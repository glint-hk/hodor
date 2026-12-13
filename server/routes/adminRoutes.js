// server/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const adminMiddleware = require('../middleware/adminMiddleware');

// Protect all routes with the middleware
router.use(adminMiddleware);

router.get('/stats', adminController.getElectionStats);

module.exports = router;