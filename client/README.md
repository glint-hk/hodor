🛡️ HODOR - Client Side (Frontend)

The frontend interface for the Hodor Student Council Voting Portal. Built with React (Vite), it provides a secure, responsive, and user-friendly experience for students to cast their votes.

⚡ Tech Stack

Framework: React 18 + Vite (Fast build tool)

Styling: Tailwind CSS (Utility-first styling)

Icons: Lucide React

HTTP Client: Axios

Authentication: @react-oauth/google (OAuth 2.0)

🚀 Installation & Setup

1. Prerequisites

Node.js (v16 or higher) installed.

The Backend server running on Port 5001 (see Server README).

2. Install Dependencies

Navigate to the client folder and install the required packages:

cd client
npm install


3. Configure Google OAuth

Open src/main.jsx and replace the placeholder with your actual Google Client ID:

const GOOGLE_CLIENT_ID = "YOUR_ACTUAL_CLIENT_ID.apps.googleusercontent.com";


4. Run Development Server

Start the frontend application:

npm run dev


The app will typically launch at http://localhost:5173.

📂 Folder Structure

Here is the breakdown of the project architecture:

client/
├── public/                 # Static assets (favicon, etc.)
├── src/
│   ├── components/         # Reusable UI & Logic Components
│   │   ├── ui/             # Generic UI elements (Modals, Buttons)
│   │   ├── CandidateCard.jsx
│   │   ├── DisclaimerModal.jsx
│   │   ├── LoginScreen.jsx
│   │   ├── NotificationProvider.jsx
│   │   ├── StepIndicator.jsx
│   │   └── VotingBooth.jsx
│   │
│   ├── constants/          # Configuration & Static Data
│   │   ├── mockData.js     # Dummy candidates for testing
│   │   └── roles.js        # Election rules & Titles
│   │
│   ├── context/            # Global State Logic
│   │   └── NotificationContext.js
│   │
│   ├── App.jsx             # Main Application Logic (Router/Auth Gate)
│   ├── main.jsx            # Entry Point & Providers
│   └── index.css           # Global Styles & Tailwind Directives
│
├── index.html              # HTML Root
├── package.json            # Dependencies
├── postcss.config.js       # CSS Processing
├── tailwind.config.js      # Tailwind Configuration
└── vite.config.js          # Vite & Proxy Configuration


📄 Detailed File Explanations

1. Core Files

src/main.jsx: The absolute entry point. It wraps the entire application in the GoogleOAuthProvider (for login) and React.StrictMode.

src/App.jsx: The "Traffic Controller". It handles the Google Login response.

If User is Null → Renders LoginScreen.

If User is Logged In → Renders DisclaimerModal.

If User Accepts Disclaimer → Renders VotingBooth.

2. Components (src/components/)

LoginScreen.jsx: A clean landing page with the "Login with Google" button.

DisclaimerModal.jsx: A modal pop-up that forces students to agree to election integrity rules (no coercion, valid ID check) before voting.

VotingBooth.jsx: The heart of the application.

Manages the Multi-Step Wizard (President → Council → Senate).

Enforces validation rules (e.g., "Must select 1 President", "Must select exactly 7 Senators").

Handles the final Vote Submission.

CandidateCard.jsx: A reusable UI card displaying a candidate's photo, name, and manifesto snippet. Handles selection highlighting.

StepIndicator.jsx: The progress bar (dots) at the top of the voting booth showing which step the user is on.

NotificationProvider.jsx: The UI component that renders the Toast alerts (popups at top-center) when errors or success messages occur.

3. Context (src/context/)

NotificationContext.js: Contains the React Context Logic for the notification system. It exports the useNotification hook used by other components to trigger alerts without using the ugly browser alert().

4. Constants (src/constants/)

roles.js: The configuration file for the election structure.

Defines role titles (e.g., "General Secretary", "Mess Secretary").

Sets limits (e.g., SENATOR_LIMIT = 7).

Edit this file to change role names without breaking code.

mockData.js: Generates dummy candidates linked to the roles defined above. Used for development/testing when the backend DB is empty.

5. UI Elements (src/components/ui/)

Modal.jsx: A generic, reusable Modal wrapper used by DisclaimerModal. Handles the backdrop blur and closing logic.

⚙️ Configuration

To change the election rules, edit src/constants/roles.js:

Example: Changing Senate Limit

// src/constants/roles.js
export const SENATOR_LIMIT = 5; // Changed from 7 to 5


Example: Adding a New Role

Add the role key to ROLES object in roles.js.

Add the role to the COUNCIL_ROLES array in VotingBooth.jsx to ensure it gets rendered in Step 2.

🔧 Troubleshooting

1. Login fails with "Proxy Error"

Ensure your Backend Server is running (npm run dev in /server).

Check vite.config.js. The target must match your backend port (usually http://localhost:5001).

2. "useNotification export is incompatible"

This means you haven't split the Context and Provider. Ensure you have both NotificationContext.js (logic) and NotificationProvider.jsx (UI).

3. Google Popup doesn't open

Check the browser console. If you see Cross-Origin-Opener-Policy errors, ensure your Backend index.js has the correct Helmet security headers configured to allow popups.