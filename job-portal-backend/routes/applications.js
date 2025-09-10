const express = require('express');
const {
  applyForJob,
  getMyApplications,
  getJobApplications,
  deleteApplication,
  updateApplicationStatus
} = require('../controllers/applicationController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .post(protect, applyForJob);

router.get('/my-applications', protect, getMyApplications);
router.get('/job/:jobId', protect, getJobApplications);

router.route('/:id')
  .delete(protect, deleteApplication);

router.put('/:id/status', protect, updateApplicationStatus);

module.exports = router;