🛡️ HODOR - Secure Student Council Voting Portal

Hodor is a robust, full-stack electronic voting system designed for college student council elections. It ensures election integrity through secure authentication, anonymous vote casting, and strict validation of complex ballot rules (e.g., "Select exactly 7 Senators").

🌟 Key Features

🔐 Secure Authentication: Google OAuth 2.0 integration restricts voting to valid college email addresses only.

🗳️ Complex Ballot Logic: Supports single-choice posts (President) and multi-choice constraints (Senate).

🚫 Double-Vote Prevention: Atomic database transactions ensure "One Student, One Vote."

📜 Mandatory Disclaimer: Enforces reading of election rules (Bid point penalties, Eligibility) before entry.

📱 Responsive UI: Modern, mobile-first interface built with React & Tailwind CSS.

🏗️ Architecture Overview

The project is a Monorepo containing both the Frontend and Backend:

/client: The User Interface.

Stack: React (Vite), Tailwind CSS, Axios.

Role: Handles the voting wizard, validation gates, and Google Login.

/server: The API & Logic Layer.

Stack: Node.js, Express, PostgreSQL.

Role: Verifies identity, enforces election window, and commits votes to the DB.

/database: SQL Scripts.

Role: Contains schema definitions and seeding scripts.

🚀 Quick Start Guide

Follow these steps to get the entire system running locally.

1. Prerequisites

Node.js (v16 or higher)

PostgreSQL (Running locally or via Docker)

Google Cloud Console Project (For OAuth Client ID)

2. Database Setup

Create a PostgreSQL database named hodor_db.

Run the initialization script:

psql -U postgres -d hodor_db -f database/schema.sql


3. Start the Backend (Port 5001)

cd server
npm install
Create a .env file based on .env.example
npm run dev


4. Start the Frontend (Port 5173)

Open a new terminal:

cd client
npm install
# Configure Google Client ID in src/main.jsx
npm run dev


Visit http://localhost:5173 to access the portal.

📋 Detailed Documentation

For specific configuration and deep-dive instructions, please refer to the folder-specific READMEs:

Frontend Documentation - Component structure, UI customization.

Backend Documentation - API Endpoints, Security implementation.

⚖️ Election Rules (Configurable)

The system is currently configured for the following structure (editable in client/src/constants/roles.js):

President (1 Seat)

Council Secretaries (6 Roles: Treasurer, Mess, Cultural, Events, Sports, Infra)

Office of the Senate (7 Seats, Strict Validation)

Includes NOTA (None of the Above) for all positions.

🤝 Contributing

Fork the repository.

Create a feature branch (git checkout -b feature/AmazingFeature).

Commit your changes (git commit -m 'Add some AmazingFeature').

Push to the branch (git push origin feature/AmazingFeature).

Open a Pull Request.

# "Hodor holds the door against election fraud."