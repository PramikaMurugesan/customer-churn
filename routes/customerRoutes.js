const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// @route   GET /api/customers
// @desc    Get all customers (with search and filter)
// @access  Private
router.get('/', customerController.getCustomers);

// @route   GET /api/customers/:id
// @desc    Get single customer
// @access  Private
router.get('/:id', customerController.getCustomer);

// @route   POST /api/customers
// @desc    Create new customer
// @access  Private
router.post('/', customerController.createCustomer);

// @route   PUT /api/customers/:id
// @desc    Update customer
// @access  Private
router.put('/:id', customerController.updateCustomer);

// @route   DELETE /api/customers/:id
// @desc    Delete customer
// @access  Private
router.delete('/:id', customerController.deleteCustomer);

module.exports = router;
