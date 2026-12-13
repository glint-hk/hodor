const { pool } = require('../config/db');
const { v4: uuidv4 } = require('uuid');

// --- 1. SUBMIT VOTE (SECURED) ---
exports.submitVote = async (req, res) => {
    // SECURITY FIX: Do not read pgp_id from body. 
    // Use the authenticated user from middleware.
    const pgp_id = req.user.pgp_id; 
    
    // Input Sanitization: Ensure selections exists
    const { selections } = req.body;
    if (!selections || typeof selections !== 'object') {
        return res.status(400).json({ message: "Invalid ballot data." });
    }

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        // 1. Double-Check: Has User Voted?
        // (We already have user data from middleware, but DB state might have changed in milliseconds)
        const userCheck = await client.query('SELECT has_voted FROM users WHERE pgp_id = $1 FOR UPDATE', [pgp_id]);
        if (userCheck.rows[0].has_voted) {
            throw new Error("Security Alert: Vote already recorded for this user.");
        }

        // 2. Check Election Config
        const configRes = await client.query('SELECT * FROM election_config LIMIT 1');
        if (!configRes.rows[0].is_active) {
            throw new Error("Election window is closed.");
        }

        const batchId = uuidv4();
        const rolesRes = await client.query('SELECT * FROM roles');
        const roles = rolesRes.rows;

        // 3. Process & Validate Each Selection
        for (const role of roles) {
            const userSelection = selections[role.role_name];
            
            // Skip if no selection made (abstain)
            if (!userSelection) continue; 

            // Senate Logic (Multi-select)
            if (role.role_name === 'Office of the Senate') {
                if (!Array.isArray(userSelection)) {
                    throw new Error("Invalid Senate selection format.");
                }
                if (userSelection.length !== 7) {
                    throw new Error("Strict Rule: Exactly 7 Senators must be selected.");
                }
                
                for (const candidateId of userSelection) {
                    // SQL INJECTION PROTECTION:
                    // We use parameterized queries ($1, $2, $3) which Postgres handles safely.
                    // Even if candidateId is "DROP TABLE", it is treated as a string string.
                    await client.query(
                        'INSERT INTO votes (role_id, candidate_id, batch_id) VALUES ($1, $2, $3)',
                        [role.role_id, candidateId, batchId]
                    );
                }
            } 
            // Single Role Logic
            else {
                if (Array.isArray(userSelection)) {
                    throw new Error(`Invalid format for ${role.role_name}`);
                }
                await client.query(
                    'INSERT INTO votes (role_id, candidate_id, batch_id) VALUES ($1, $2, $3)',
                    [role.role_id, userSelection, batchId]
                );
            }
        }

        // 4. Mark as Voted
        await client.query(
            'UPDATE users SET has_voted = TRUE, voted_at = NOW() WHERE pgp_id = $1',
            [pgp_id]
        );

        await client.query('COMMIT');
        
        console.log(`🗳️ Vote cast by ${pgp_id}`);
        res.json({ success: true, receipt: batchId });

    } catch (err) {
        await client.query('ROLLBACK');
        console.error("Vote Transaction Failed:", err.message);
        res.status(400).json({ success: false, message: err.message });
    } finally {
        client.release();
    }
};

// --- 2. FETCH CANDIDATES (Unchanged but safe) ---
exports.getCandidates = async (req, res) => {
    try {
        const client = await pool.connect();
        const rolesRes = await client.query('SELECT * FROM roles ORDER BY display_order');
        const query = `
            SELECT c.candidate_id, c.display_name, c.tagline, c.photo_url, c.manifesto_url, r.role_name
            FROM candidates c
            JOIN roles r ON c.role_id = r.role_id
            WHERE c.is_disqualified = FALSE
        `;
        const candidatesRes = await client.query(query);
        client.release();

        const grouped = {};
        rolesRes.rows.forEach(r => { grouped[r.role_name] = []; });

        const BASE_URL = process.env.BASE_URL || 'http://localhost:5001';

        candidatesRes.rows.forEach(c => {
            if (grouped[c.role_name]) {
                const fullPhotoUrl = c.photo_url.startsWith('http') ? c.photo_url : `${BASE_URL}${c.photo_url}`;
                const fullManifestoUrl = c.manifesto_url ? (c.manifesto_url.startsWith('http') ? c.manifesto_url : `${BASE_URL}${c.manifesto_url}`) : null;

                grouped[c.role_name].push({
                    id: c.candidate_id,
                    name: c.display_name,
                    manifesto: c.tagline, 
                    manifestoUrl: fullManifestoUrl,
                    photo: fullPhotoUrl,
                    role: c.role_name
                });
            }
        });

        res.json({ success: true, candidates: grouped });
    } catch (err) {
        res.status(500).json({ success: false, message: "Failed to load ballot data" });
    }
};