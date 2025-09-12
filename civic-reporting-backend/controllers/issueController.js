const Issue = require('../models/Issue');
const cloudinary = require('../config/cloudinary');

// @desc    Create a new issue
// @route   POST /api/issues
// @access  Private
exports.createIssue = async (req, res) => {
  try {
    const { title, description, longitude, latitude } = req.body;

    if (!title || !description || !longitude || !latitude) {
      return res.status(400).json({ msg: 'Please enter all fields' });
    }

    let photoData = {};
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream({ folder: 'sih_issues' }, (error, result) => {
          if (error) reject(error);
          resolve(result);
        });
        uploadStream.end(req.file.buffer);
      });
      photoData = { url: result.secure_url, public_id: result.public_id };
    }

    const issueData = {
      title,
      description,
      location: {
        type: 'Point',
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
      },
      photo: photoData,
      user: req.user.id,
    };

    const issue = await Issue.create(issueData);
    res.status(201).json({ success: true, data: issue });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get issues for the logged-in user
// @route   GET /api/issues/myissues
// @access  Private
exports.getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ user: req.user.id });
    res.status(200).json({
      success: true,
      count: issues.length,
      data: issues,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all issues
// @route   GET /api/issues
// @access  Public
exports.getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find().populate('user', 'name'); // Populate user's name
    res.status(200).json({
      success: true,
      count: issues.length,
      data: issues,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get a single issue by ID
// @route   GET /api/issues/:id
// @access  Public
exports.getIssueById = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id).populate('user', 'name');
    if (!issue) {
      return res.status(404).json({ success: false, msg: 'Issue not found' });
    }
    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Update an issue's status
// @route   PUT /api/issues/:id
// @access  Private/Admin
exports.updateIssueStatus = async (req, res) => {
  try {
    let issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ success: false, msg: 'Issue not found' });
    }
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, msg: 'Status is required' });
    }
    issue = await Issue.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete an issue
// @route   DELETE /api/issues/:id
// @access  Private/Admin
exports.deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ success: false, msg: 'Issue not found' });
    }

    if (issue.photo && issue.photo.public_id) {
      await cloudinary.uploader.destroy(issue.photo.public_id);
    }
    
    await Issue.deleteOne({ _id: req.params.id });

    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};