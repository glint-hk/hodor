import React, { useState, useCallback } from 'react';
import { AlertCircle, CheckCircle, X } from 'lucide-react';
import { NotificationContext } from '../context/NotificationContext'; // Import from the logic file

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((message, type = 'error') => {
    setNotification({ message, type });
    // Auto hide after 4 seconds
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  }, []);

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      
      {/* Toast UI Overlay */}
      {notification && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-[150] animate-bounce-in">
          <div className={`flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl border ${
            notification.type === 'error' 
              ? 'bg-red-50 border-red-200 text-red-800' 
              : 'bg-green-50 border-green-200 text-green-800'
          }`}>
            {notification.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
            <span className="font-medium">{notification.message}</span>
            <button onClick={() => setNotification(null)} className="ml-2 opacity-60 hover:opacity-100">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </NotificationContext.Provider>
  );
};

export default NotificationProvider;