const express = require('express');
const router = express.Router();
const predictionController = require('../controllers/predictionController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// @route   POST /api/predict/:id
// @desc    Predict churn for a customer
// @access  Private
router.post('/:id', predictionController.predictCustomerChurn);

// @route   POST /api/predict/batch/all
// @desc    Predict churn for all customers
// @access  Private
router.post('/batch/all', predictionController.predictAllCustomers);

module.exports = router;
