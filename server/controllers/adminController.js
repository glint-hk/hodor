// server/controllers/adminController.js
const { pool } = require('../config/db');

exports.getElectionStats = async (req, res) => {
  try {
    const client = await pool.connect();

    // 1. Total Eligible Voters
    const totalVotersRes = await client.query('SELECT COUNT(*) FROM users');
    const totalVoters = parseInt(totalVotersRes.rows[0].count);

    // 2. Total Votes Cast
    const votesCastRes = await client.query('SELECT COUNT(*) FROM users WHERE has_voted = TRUE');
    const votesCast = parseInt(votesCastRes.rows[0].count);

    // 3. Calculate Turnout
    const turnout = totalVoters === 0 ? 0 : ((votesCast / totalVoters) * 100).toFixed(2);

    // 4. Get Recent Activity (Audit Log placeholder)
    // For now, we just show the latest 5 timestamps
    const recentVotesRes = await client.query('SELECT voted_at FROM users WHERE has_voted = TRUE ORDER BY voted_at DESC LIMIT 5');

    client.release();

    res.json({
      success: true,
      stats: {
        totalVoters,
        votesCast,
        turnout,
        remaining: totalVoters - votesCast
      },
      recentActivity: recentVotesRes.rows
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Stats fetch failed" });
  }
};