const axios = require('axios');
const { pool } = require('../config/db');

const authMiddleware = async (req, res, next) => {
  try {
    // 1. Get Token from Header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: "Authorization token missing" });
    }
    const token = authHeader.split(' ')[1];

    // 2. Verify with Google (Ensures token wasn't forged)
    // Note: For high traffic, consider verifying signature locally or caching
    const googleRes = await axios.get(`https://www.googleapis.com/oauth2/v3/userinfo`, {
        headers: { Authorization: `Bearer ${token}` }
    });

    const email = googleRes.data.email;

    // 3. Find User in DB
    const client = await pool.connect();
    const userRes = await client.query('SELECT * FROM users WHERE email = $1', [email]);
    client.release();

    if (userRes.rows.length === 0) {
      return res.status(403).json({ message: "User not found in registry" });
    }

    // 4. Attach User to Request Object
    // This is the source of truth for the rest of the app
    req.user = userRes.rows[0];
    
    next();
  } catch (err) {
    console.error("Auth Middleware Error:", err.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;