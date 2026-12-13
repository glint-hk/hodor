import React, { useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import LoginScreen from './components/LoginScreen';
import VotingBooth from './components/VotingBooth';
import AdminDashboard from './components/AdminDashboard';
import DisclaimerModal from './components/DisclaimerModal';
import { NotificationProvider } from './components/NotificationProvider';

// Get Admin Email from Environment Variables
const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

export default function App() {
  const [user, setUser] = useState(null);
  const [googleToken, setGoogleToken] = useState(null); // Store token for Admin API calls
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);

  // --- GOOGLE LOGIN HANDLER ---
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // 1. Save the token (Required for voting security)
        setGoogleToken(tokenResponse.access_token);
        
        // 2. Verify with Backend
        const res = await axios.post('/api/auth/google-login', {
          token: tokenResponse.access_token
        });

        if (res.data.success) {
          setUser(res.data.user);
          // Reset disclaimer state on new login
          setDisclaimerAccepted(false);
        }
      } catch (err) {
        console.error("Login Error:", err);
        alert(err.response?.data?.message || "Login Verification Failed");
      }
    },
    onError: () => alert("Google Login Popup Failed to Open"),
  });

  // --- LOGOUT HANDLER ---
  const handleLogout = () => {
    setUser(null);
    setGoogleToken(null);
    setDisclaimerAccepted(false);
  };

  return (
    <NotificationProvider>
      {/* ROOT CONTAINER: 
          Updated to bg-[#020202] (Pitch Black) to match the new "Gilded Vault" theme.
          Added 'font-sans' to ensure Montserrat is the default.
      */}
      <div className="min-h-screen bg-[#020202] font-sans text-slate-200 selection:bg-amber-900/30">
        
        {!user ? (
          // STATE 1: LOGGED OUT
          <LoginScreen onGoogleLogin={() => login()} />
        ) : (
          // STATE 2: LOGGED IN
          user.email === ADMIN_EMAIL ? (
            // ROUTE A: ADMIN DASHBOARD
            <AdminDashboard 
              user={user} 
              onLogout={handleLogout} 
              googleToken={googleToken} 
            />
          ) : (
            // ROUTE B: VOTER FLOW
            <>
              {/* The Modal is physically separate but logically gates the view */}
              <DisclaimerModal 
                isOpen={!disclaimerAccepted} 
                onAccept={() => setDisclaimerAccepted(true)} 
              />
              
              {/* Only render Booth if disclaimer is accepted */}
              {disclaimerAccepted && (
                <VotingBooth 
                  user={user} 
                  onLogout={handleLogout} 
                  googleToken={googleToken} 
                />
              )}
            </>
          )
        )}
      </div>
    </NotificationProvider>
  );
}