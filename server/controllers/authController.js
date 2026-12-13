const { pool } = require('../config/db');
const axios = require('axios');

exports.googleLogin = async (req, res) => {
    const { token } = req.body;
    console.log("👉 Login Attempt Received.");

    try {
        const googleRes = await axios.get(`https://www.googleapis.com/oauth2/v3/userinfo`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        
        const { email, sub: googleId } = googleRes.data;
        console.log(`✅ Google Verified: ${email}`);

        const client = await pool.connect();
        const userCheck = await client.query('SELECT * FROM users WHERE email = $1', [email]);
        client.release();

        if (userCheck.rows.length === 0) {
            console.warn(`❌ User not found: ${email}`);
            return res.status(401).json({ 
                success: false, 
                message: "Email not found in student registry." 
            });
        }

        const user = userCheck.rows[0];

        if (!user.google_id) {
            await pool.query('UPDATE users SET google_id = $1 WHERE email = $2', [googleId, email]);
        }

        return res.json({
            success: true,
            user: {
                pgp_id: user.pgp_id,
                name: user.full_name,
                email: user.email,
                hasVoted: user.has_voted
            }
        });

    } catch (err) {
        console.error("🔥 Auth Error:", err.message);
        
        if (res.headersSent) {
            console.warn("⚠️ Headers already sent. Skipping error response.");
            return;
        }

        if (err.response) {
            return res.status(401).json({ success: false, message: "Invalid Google Token" });
        }

        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};