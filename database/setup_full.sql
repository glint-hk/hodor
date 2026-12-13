-- ==========================================
-- 1. CLEAN SLATE (Drop existing to start fresh)
-- ==========================================
DROP TABLE IF EXISTS votes CASCADE;
DROP TABLE IF EXISTS candidates CASCADE;
DROP TABLE IF EXISTS roles CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS election_config CASCADE;

-- ==========================================
-- 2. TABLE DEFINITIONS
-- ==========================================

-- Election Window Configuration
CREATE TABLE election_config (
    id SERIAL PRIMARY KEY,
    election_name VARCHAR(100) DEFAULT 'Student Council Election 2025',
    start_time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    end_time TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '7 days'),
    is_active BOOLEAN DEFAULT TRUE
);

-- Users (Voters)
CREATE TABLE users (
    pgp_id VARCHAR(50) PRIMARY KEY, -- e.g. PGP41001
    google_id VARCHAR(255) UNIQUE,
    email VARCHAR(150) UNIQUE NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    
    -- Status Flags
    has_voted BOOLEAN DEFAULT FALSE,
    voted_at TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Roles (Positions)
CREATE TABLE roles (
    role_id SERIAL PRIMARY KEY,
    role_name VARCHAR(100) NOT NULL, 
    max_selections_allowed INT DEFAULT 1,
    display_order INT NOT NULL
);

-- Candidates
CREATE TABLE candidates (
    candidate_id SERIAL PRIMARY KEY,
    role_id INT REFERENCES roles(role_id),
    display_name VARCHAR(150) NOT NULL,
    tagline VARCHAR(140),           -- Short bio/hook
    manifesto_url VARCHAR(255),     -- Path to PDF file (e.g. /uploads/file.pdf)
    photo_url VARCHAR(255),         -- Path to Photo
    is_disqualified BOOLEAN DEFAULT FALSE
);

-- Votes (Anonymous Ledger)
CREATE TABLE votes (
    role_id INT NOT NULL REFERENCES roles(role_id),
    candidate_id INT NOT NULL REFERENCES candidates(candidate_id),
    batch_id UUID NOT NULL,  -- Groups one voter's choices together anonymously
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Composite primary key ensures no duplicate votes for the same role by same batch
    PRIMARY KEY (batch_id, role_id, candidate_id)
);

-- ==========================================
-- 3. SEED DATA (INITIAL SETUP)
-- ==========================================

-- A. Activate Election
INSERT INTO election_config (is_active) VALUES (TRUE);

-- B. Define Roles (President, 6 Secretaries, Senate)
INSERT INTO roles (role_name, max_selections_allowed, display_order) VALUES
('President', 1, 1),
('Treasurer', 1, 2),
('Mess Secretary', 1, 3),
('Cultural Secretary', 1, 4),
('Events Secretary', 1, 5),
('Sports Secretary', 1, 6),
('Infrastructure & IT Secretary', 1, 7),
('Office of the Senate', 7, 8);

-- C. Insert Admin User (THE CHOSEN ONE)
INSERT INTO users (pgp_id, full_name, email, has_voted) 
VALUES ('ADMIN_001', 'Election Commission', 'km@iiml.ac.in', FALSE);

-- D. Insert Dummy Candidates (For Testing)
-- Note: These point to '/uploads/sample_manifesto.pdf' which you must ensure exists in server/uploads

-- President Candidates
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES 
((SELECT role_id FROM roles WHERE role_name='President'), 'Aditya Roy', 'Policy over politics.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya'),
((SELECT role_id FROM roles WHERE role_name='President'), 'Sneha Kapoor', 'Your voice, my command.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha');

-- Treasurer Candidates
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES 
((SELECT role_id FROM roles WHERE role_name='Treasurer'), 'Rohan Das', 'Every rupee counts.', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan');

-- Senate Candidates (Insert a few for testing multi-select)
INSERT INTO candidates (role_id, display_name, tagline, manifesto_url, photo_url) VALUES 
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Rahul D', 'Senate Member 1', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Priya S', 'Senate Member 2', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Amit K', 'Senate Member 3', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Zara M', 'Senate Member 4', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zara'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Vikram R', 'Senate Member 5', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Neha G', 'Senate Member 6', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neha'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Kavya L', 'Senate Member 7', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya'),
((SELECT role_id FROM roles WHERE role_name='Office of the Senate'), 'Arjun B', 'Senate Member 8', '/uploads/sample_manifesto.pdf', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun');

-- ==========================================
-- 4. VERIFICATION
-- ==========================================
SELECT count(*) as role_count FROM roles;
SELECT count(*) as candidate_count FROM candidates;
SELECT * FROM users WHERE email = 'km@iiml.ac.in';