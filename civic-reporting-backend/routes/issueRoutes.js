const express = require('express');
const router = express.Router();
const { 
  createIssue, 
  getAllIssues, 
  getIssueById, 
  updateIssueStatus, 
  getMyIssues, 
  deleteIssue // Import deleteIssue
} = require('../controllers/issueController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/myissues').get(protect, getMyIssues);

router
  .route('/')
  .get(getAllIssues)
  .post(protect, upload, createIssue);

router
  .route('/:id')
  .get(getIssueById)
  .put(protect, authorize('admin'), updateIssueStatus)
  .delete(protect, authorize('admin'), deleteIssue); // Add delete method

module.exports = router;