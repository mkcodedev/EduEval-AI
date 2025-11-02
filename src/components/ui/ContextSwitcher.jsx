import React from 'react';
import PublicHeader from './PublicHeader';
import AuthenticatedSidebar from './AuthenticatedSidebar';

const ContextSwitcher = ({ 
  isAuthenticated = false, 
  userRole = 'admin',
  sidebarCollapsed = false 
}) => {
  if (!isAuthenticated) {
    return <PublicHeader />;
  }

  return <AuthenticatedSidebar isCollapsed={sidebarCollapsed} userRole={userRole} />;
};

export default ContextSwitcher;