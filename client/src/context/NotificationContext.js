import { createContext, useContext } from 'react';

// 1. Create the Context
export const NotificationContext = createContext({
  showNotification: () => console.warn("NotificationProvider missing")
});

// 2. Export the Hook
export const useNotification = () => useContext(NotificationContext);