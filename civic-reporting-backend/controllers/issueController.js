const Issue = require("../models/Issue");
const cloudinary = require("../config/cloudinary");

// @desc    Create a new issue
// @route   POST /api/issues
// @access  Private
exports.createIssue = async (req, res) => {
  try {
    const { title, description, longitude, latitude, category } = req.body;

    if (!title || !description || !longitude || !latitude || !category) {
      return res
        .status(400)
        .json({
          success: false,
          msg: "Please enter all fields, including category",
        });
    }

    let photoData = {};
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: "sih_issues" },
          (error, result) => {
            if (error) reject(error);
            resolve(result);
          }
        );
        uploadStream.end(req.file.buffer);
      });
      photoData = { url: result.secure_url, public_id: result.public_id };
    }

    const issueData = {
      title,
      description,
      category,
      location: {
        type: "Point",
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
      },
      photo: photoData,
      user: req.user.id,
    };

    const issue = await Issue.create(issueData);
    res.status(201).json({ success: true, data: issue });
  } catch (err) {
    console.error(err.message);
    // FIX: Standardized JSON error response
    res.status(500).json({ success: false, msg: "Server Error" });
  }
};

// @desc    Get all issues with pagination
// @route   GET /api/issues
// @access  Public
exports.getAllIssues = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const startIndex = (page - 1) * limit;

    const totalIssues = await Issue.countDocuments();

    const issues = await Issue.find()
      .populate("user", "name")
      .sort({ createdAt: -1 })
      .skip(startIndex)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: issues.length,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalIssues / limit),
        totalIssues: totalIssues,
      },
      data: issues,
    });
  } catch (err) {
    console.error(err.message);
    // FIX: Standardized JSON error response
    res.status(500).json({ success: false, msg: "Server Error" });
  }
};

// @desc    Get issues for the logged-in user
// @route   GET /api/issues/myissues
// @access  Private
exports.getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.status(200).json({
      success: true,
      count: issues.length,
      data: issues,
    });
  } catch (err) {
    console.error(err.message);
    // FIX: Standardized JSON error response
    res.status(500).json({ success: false, msg: "Server Error" });
  }
};

// @desc    Get a single issue by ID
// @route   GET /api/issues/:id
// @access  Public
exports.getIssueById = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id).populate("user", "name");
    if (!issue) {
      return res.status(404).json({ success: false, msg: "Issue not found" });
    }
    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (err) {
    console.error(err.message);
    // FIX: Standardized JSON error response
    res.status(500).json({ success: false, msg: "Server Error" });
  }
};

// @desc    Update an issue's status
// @route   PUT /api/issues/:id
// @access  Private (Admin Only)
exports.updateIssueStatus = async (req, res) => {
  try {
    let issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({ success: false, msg: "Issue not found" });
    }

    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({
          success: false,
          msg: "User not authorized to update issue status",
        });
    }

    const { status } = req.body;
    if (!status) {
      return res
        .status(400)
        .json({ success: false, msg: "Status is required" });
    }

    issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (err) {
    console.error(err.message);
    // FIX: Standardized JSON error response
    res.status(500).json({ success: false, msg: "Server Error" });
  }
};

// @desc    Delete an issue
// @route   DELETE /api/issues/:id
// @access  Private (Admin or Owner)
exports.deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({ success: false, msg: "Issue not found" });
    }

    if (issue.user.toString() !== req.user.id && req.user.role !== "admin") {
      return res
        .status(403)
        .json({
          success: false,
          msg: "User not authorized to delete this issue",
        });
    }

    if (issue.photo && issue.photo.public_id) {
      await cloudinary.uploader.destroy(issue.photo.public_id);
    }

    await Issue.deleteOne({ _id: req.params.id });

    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    console.error(err.message);
    // FIX: Standardized JSON error response
    res.status(500).json({ success: false, msg: "Server Error" });
  }
};
