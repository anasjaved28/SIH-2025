const express = require('express');
const router = express.Router();
const { 
  createIssue, 
  getAllIssues, 
  getIssueById, 
  updateIssueStatus, 
  getMyIssues, 
  deleteIssue
} = require('../controllers/issueController');
const { protect } = require('../middleware/auth'); // No longer need authorize here
const upload = require('../middleware/upload');

// Get issues for the currently logged-in user
router.route('/myissues').get(protect, getMyIssues);

// Get all issues (public) or create a new one (protected)
router
  .route('/')
  .get(getAllIssues)
  .post(protect, upload, createIssue);

// Get, update, or delete a specific issue
router
  .route('/:id')
  .get(getIssueById)
  // FIX: Protect the route, but let the controller handle role-specific logic
  .put(protect, updateIssueStatus)
  .delete(protect, deleteIssue);

module.exports = router;