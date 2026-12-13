🛡️ HODOR - Server Side (Backend)

The backend API for the Hodor Student Council Voting Portal. Built with Node.js and Express, it handles secure authentication, vote transactions, and database management.

⚡ Tech Stack

Runtime: Node.js

Framework: Express.js

Database: PostgreSQL

Security: Helmet, CORS, JSON Web Tokens (JWT) concept

Authentication: Google OAuth 2.0 Verification

🚀 Installation & Setup

1. Prerequisites

PostgreSQL installed and running locally or in the cloud.

Node.js (v16+) installed.

2. Install Dependencies

Navigate to the server folder and install the required packages:

cd server
npm install


3. Environment Configuration

Create a .env file in the server/ root directory with the following credentials:

# Database Configuration
DB_USER=postgres
DB_PASSWORD=your_secure_password
DB_HOST=localhost
DB_NAME=hodor_db
DB_PORT=5432

# Server Configuration
PORT=5001
JWT_SECRET=some_super_secret_random_string


4. Database Initialization

Run the provided SQL schema to create the necessary tables (users, votes, candidates, etc.).

Tool: Use pgAdmin or psql.

File: ../database/schema.sql (Found in the root project folder).

5. Start the Server

Run the development server with auto-restart (nodemon):

npm run dev


Success Message: 🛡️ Hodor Server running on port 5001 and ✅ Connected to Hodor Database.

📂 Folder Structure

Here is the breakdown of the API architecture:

server/
├── config/             # Configuration files
│   └── db.js           # PostgreSQL connection pool setup
│
├── controllers/        # Business Logic (The "Brain")
│   ├── authController.js   # Handles Google Token verification & User Lookup
│   └── voteController.js   # Handles Vote Casting, Validation Gates (7 Senators)
│
├── routes/             # API Route Definitions (The "URL Map")
│   ├── authRoutes.js       # /api/auth/*
│   └── electionRoutes.js   # /api/election/*
│
├── index.js            # Entry Point (Server setup, Middleware, Route mounting)
├── package.json        # Dependencies list
└── .env                # Environment Secrets (Not committed to Git)


🔌 API Endpoints

Authentication

POST /api/auth/google-login

Purpose: Verifies the Google Access Token sent by the frontend and checks if the email exists in the users table.

Body: { "token": "google_access_token_..." }

Response:

200 OK: Returns User details (pgp_id, name, hasVoted).

401 Unauthorized: If the email is not found in the college registry (DB).

Election

POST /api/election/vote

Purpose: Casts the final vote.

Checks:

Is the election window open?

Has the user already voted?

Are there exactly 7 Senators selected?

Body:

{
  "pgp_id": "PGP41055",
  "selections": {
    "President": "cand_id_1",
    "Office of the Senate": ["id_1", "id_2", ... "id_7"]
  }
}


Response: Returns a unique Transaction Receipt (HDR-XXXX).

GET /api/election/candidates

Purpose: Fetches the list of active candidates for the ballot.

Current Status: In Phase 4, this will pull from the DB. Currently, the Frontend uses Mock Data for testing.

🛡️ Security Features

Transaction Atomicity:

Uses SQL BEGIN, COMMIT, and ROLLBACK.

Ensures that a user is marked as "Voted" ONLY if their vote is successfully recorded. If any part fails, the whole action is undone.

Strict Validation:

Server-Side Logic: Even if a hacker bypasses the frontend UI to send 8 Senators, the voteController.js will reject the request at the API level.

Identity Protection:

No Direct Link: The votes table does not contain the user_id. We track who voted in the users table (boolean flag) and what was voted in the votes table separately, preserving anonymity.

🔧 Troubleshooting

1. password authentication failed for user "postgres"

Fix: Open server/.env and update DB_PASSWORD to match your local PostgreSQL installation password.

2. relation "users" does not exist

Fix: You haven't run the schema.sql script yet. The database is empty. Run the SQL script to create tables.

3. EADDRINUSE: address already in use :::5000

Fix: Port 5000 is often blocked by MacOS AirPlay. We default to Port 5001. Ensure your .env says PORT=5001.