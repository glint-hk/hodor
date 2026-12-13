const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Define the route
router.post('/google-login', authController.googleLogin);

// CRITICAL: Must export 'router' directly, not as an object
module.exports = router;