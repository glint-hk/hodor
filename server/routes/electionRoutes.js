const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');
const authMiddleware = require('../middleware/authMiddleware'); // Import

// Public Route (Fetch Candidates)
router.get('/candidates', voteController.getCandidates);

// PROTECTED ROUTE (Voting)
// 1. Verify Token first
// 2. Execute Vote Logic
router.post('/vote', authMiddleware, voteController.submitVote);

module.exports = router;