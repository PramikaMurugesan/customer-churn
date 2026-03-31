const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

// ✅ TEST ROUTE (for browser checking)
router.get('/', (req, res) => {
  res.json({
    message: 'Auth route working ✅'
  });
});

// @route   POST /api/auth/register
router.post('/register', authController.register);

// @route   POST /api/auth/login
router.post('/login', authController.login);

// @route   GET /api/auth/me (protected)
router.get('/me', auth, authController.getCurrentUser);

module.exports = router;