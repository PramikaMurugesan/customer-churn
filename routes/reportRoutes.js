const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// @route   GET /api/reports
// @desc    Get analytics and reports
// @access  Private
router.get('/', reportController.getReports);

// @route   GET /api/reports/high-risk
// @desc    Get high-risk customers
// @access  Private
router.get('/high-risk', reportController.getHighRiskCustomers);

module.exports = router;
