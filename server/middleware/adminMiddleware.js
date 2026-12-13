const axios = require('axios');

const adminMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    // Verify token with Google to get the email securely
    const googleRes = await axios.get(`https://www.googleapis.com/oauth2/v3/userinfo`, {
        headers: { Authorization: `Bearer ${token}` }
    });

    const email = googleRes.data.email;

    // THE GOLDEN RULE: Only this email passes
    if (email !== 'km@iiml.ac.in') {
      return res.status(403).json({ message: "Access Denied: Admin only." });
    }

    req.adminEmail = email;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Admin verification failed" });
  }
};

module.exports = adminMiddleware;