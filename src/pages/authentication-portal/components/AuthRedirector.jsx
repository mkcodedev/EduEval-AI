import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { getUserRole } from '../../../lib/userProfile';

const dashboardRoutes = {
  admin: '/admin-control-center',
  organization: '/organization-dashboard',
  teacher: '/organization-dashboard',
  student: '/organization-dashboard',
};

export default function AuthRedirector() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const go = async () => {
      if (!user) return;
      // Only auto-redirect from the auth portal
      if (!location.pathname.startsWith('/authentication-portal')) return;
      try {
        const { role } = await getUserRole(user.id);
        const userRole = role || user?.user_metadata?.role || 'organization';
        const path = dashboardRoutes[userRole] || '/organization-dashboard';
        navigate(path, { replace: true });
      } catch {
        navigate('/organization-dashboard', { replace: true });
      }
    };
    go();
  }, [user, navigate, location.pathname]);

  return null;
}
