import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

const AuthenticatedSidebar = ({ isCollapsed = false, userRole = 'admin' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut, user } = useAuth();
  const { show } = useToast();

  const getNavigationItems = () => {
    const baseItems = [
      {
        label: 'Dashboard',
        path:
          userRole === 'admin'
            ? '/admin-control-center'
            : userRole === 'teacher'
            ? '/teacher-dashboard'
            : userRole === 'student'
            ? '/student-dashboard'
            : '/organization-dashboard',
        icon: 'LayoutDashboard',
      },
    ];

    if (userRole === 'admin') {
      return [
        ...baseItems,
        { label: 'Organizations', path: '/admin-organizations', icon: 'Building2' },
        { label: 'Users', path: '/admin-users', icon: 'Users' },
        { label: 'Analytics', path: '/admin-analytics', icon: 'BarChart3' },
        { label: 'Settings', path: '/admin-settings', icon: 'Settings' },
      ];
    }

    if (userRole === 'teacher') {
      // Slimmed menu for teachers: only what they need
      return [
        ...baseItems,
        { label: 'Evaluations', path: '/evaluations', icon: 'FileText' },
        { label: 'Profile', path: '/profile', icon: 'User' },
      ];
    }

    if (userRole === 'student') {
      // Focused menu for students
      return [
        ...baseItems,
        { label: 'Evaluations', path: '/evaluations', icon: 'FileText' },
        { label: 'Profile', path: '/profile', icon: 'User' },
      ];
    }

    // Default (organization)
    return [
      ...baseItems,
      { label: 'Evaluations', path: '/evaluations', icon: 'FileText' },
      { label: 'Teachers', path: '/teachers', icon: 'Users' },
      { label: 'Students', path: '/students', icon: 'GraduationCap' },
      { label: 'Reports', path: '/reports', icon: 'BarChart3' },
      { label: 'Settings', path: '/settings', icon: 'Settings' },
    ];
  };

  const navigationItems = getNavigationItems();
  const isActivePath = (path) => location?.pathname === path;

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      const { error } = await signOut();
      // Always close mobile menu and route away
      setIsMobileMenuOpen(false);
      if (!error) {
        navigate('/', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
      // Show a single toast immediately and prevent duplicate from auth listener
      show('Signed out successfully', { type: 'info' });
  try { localStorage.removeItem('auth_intent'); } catch (e) { void e }
      // Fallback hard redirect shortly after to eliminate stale state
      setTimeout(() => {
        if (window?.location?.pathname !== '/') {
          window.location.replace('/');
        }
      }, 100);
    } catch {
      setIsMobileMenuOpen(false);
      navigate('/', { replace: true });
      show('Signed out', { type: 'info' });
  try { localStorage.removeItem('auth_intent'); } catch (e) { void e }
      setTimeout(() => window.location.replace('/'), 100);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-90 lg:flex-col bg-card border-r border-border transition-all duration-300 ${
        isCollapsed ? 'lg:w-16' : 'lg:w-64'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center h-16 px-4 border-b border-border">
            <Link to="/home-landing" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center flex-shrink-0">
                <Icon name="GraduationCap" size={20} color="white" />
              </div>
              {!isCollapsed && (
                <span className="text-xl font-heading font-semibold text-foreground">
                  EduEval AI
                </span>
              )}
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-smooth group ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
                title={isCollapsed ? item?.label : undefined}
              >
                <Icon 
                  name={item?.icon} 
                  size={20} 
                  className="flex-shrink-0"
                />
                {!isCollapsed && (
                  <span className="ml-3">{item?.label}</span>
                )}
              </Link>
            ))}
          </nav>

          {/* User Profile & Logout */}
          <div className="p-4 border-t border-border">
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} mb-3`}>
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="User" size={16} color="white" />
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {user?.user_metadata?.name || user?.email || (userRole === 'admin' ? 'Admin User' : 'User')}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {userRole === 'admin' ? 'System Administrator' : userRole === 'teacher' ? 'Teacher' : userRole === 'student' ? 'Student' : 'Organization Manager'}
                  </p>
                </div>
              )}
            </div>
            <Button
              variant="ghost"
              size={isCollapsed ? "icon" : "sm"}
              onClick={handleLogout}
              className="w-full"
              iconName="LogOut"
              iconPosition="left"
              title={isCollapsed ? 'Logout' : undefined}
              disabled={isLoggingOut}
            >
              {!isCollapsed && (isLoggingOut ? 'Logging out…' : 'Logout')}
            </Button>
          </div>
        </div>
      </aside>
      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-90 bg-card border-t border-border">
        <div className="flex items-center justify-around h-16 px-4">
          {navigationItems?.slice(0, 4)?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex flex-col items-center justify-center space-y-1 p-2 rounded-md transition-smooth ${
                isActivePath(item?.path)
                  ? 'text-primary' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={item?.icon} size={20} />
              <span className="text-xs font-medium">{item?.label}</span>
            </Link>
          ))}
          <button
            onClick={toggleMobileMenu}
            className="flex flex-col items-center justify-center space-y-1 p-2 rounded-md text-muted-foreground hover:text-foreground transition-smooth"
          >
            <Icon name="MoreHorizontal" size={20} />
            <span className="text-xs font-medium">More</span>
          </button>
        </div>
      </div>
      {/* Mobile More Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-100 bg-black bg-opacity-50" onClick={toggleMobileMenu}>
          <div className="fixed bottom-16 left-0 right-0 bg-card border-t border-border rounded-t-lg">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Menu</h3>
                <button
                  onClick={toggleMobileMenu}
                  className="p-2 rounded-md hover:bg-muted transition-smooth"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
              <nav className="space-y-2">
                {navigationItems?.slice(4)?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={toggleMobileMenu}
                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                      isActivePath(item?.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Icon name={item?.icon} size={20} className="mr-3" />
                    {item?.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center space-x-3 mb-3 px-3">
                    <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                      <Icon name="User" size={16} color="white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {user?.email || (userRole === 'admin' ? 'Admin User' : 'Organization User')}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {userRole === 'admin' ? 'System Administrator' : userRole === 'student' ? 'Student' : 'Organization Manager'}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="w-full"
                    iconName="LogOut"
                    iconPosition="left"
                    disabled={isLoggingOut}
                  >
                    {isLoggingOut ? 'Logging out…' : 'Logout'}
                  </Button>
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AuthenticatedSidebar;