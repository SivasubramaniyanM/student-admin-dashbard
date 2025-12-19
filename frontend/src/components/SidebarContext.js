import React, { createContext, useContext, useState } from 'react';

// Create the context
const SidebarContext = createContext();

// Provide the context
export const SidebarProvider = ({ children }) => {
  const [currentTitle, setCurrentTitle] = useState('Dashboard');

  return (
    <SidebarContext.Provider value={{ currentTitle, setCurrentTitle }}>
      {children}
    </SidebarContext.Provider>
  );
};

// Custom hook to use the context
export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};
