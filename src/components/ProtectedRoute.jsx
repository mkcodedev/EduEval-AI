import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * ProtectedRoute component to guard routes that require authentication
 * Redirects to login if user is not authenticated
 */
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Redirect to Home if not authenticated (logout or direct access)
  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // Check role-based access if roles are specified
  if (allowedRoles.length > 0) {
    const userRole = user?.user_metadata?.role;
    
    if (!allowedRoles.includes(userRole)) {
      // Redirect to appropriate dashboard based on user's role
      const roleRedirects = {
        admin: '/admin-control-center',
        organization: '/organization-dashboard',
        teacher: '/organization-dashboard',
        student: '/organization-dashboard'
      };
      
      return <Navigate to={roleRedirects[userRole] || '/'} replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
