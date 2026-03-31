const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

// @route   POST /api/contact
// @desc    Submit contact form
// @access  Public
router.post('/', contactController.submitContact);

// @route   GET /api/contact
// @desc    Get all contacts (admin)
// @access  Public (should be protected in production)
router.get('/', contactController.getAllContacts);

module.exports = router;
