import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from 'components/ui/Input';
import Button from 'components/ui/Button';
import { Checkbox } from 'components/ui/Checkbox';
import RoleSelector from './RoleSelector';
import { useAuth } from '../../../contexts/AuthContext';
import { getUserRole } from '../../../lib/userProfile';

const LoginForm = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    }
    
    if (!formData?.role) {
      newErrors.role = 'Please select your role';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  // Small helper used only for role fetch fallback timing
  const withTimeout = (promise, ms) => Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('TIMEOUT')), ms)),
  ]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      // Sign in (AuthContext handles its own timeout and offline fallback)
      const { data, error } = await signIn({
        email: formData?.email,
        password: formData?.password,
        role: formData?.role,
      });

      if (error) {
        const msg = (error?.message || '')?.toLowerCase();
        let friendly = error?.message || 'Invalid email or password. Please try again.';
        if (msg.includes('invalid login credentials')) {
          // Requested behavior: show only "Wrong password" for bad credentials
          friendly = 'Wrong password';
        }
        if (msg.includes('email not confirmed')) {
          friendly = 'Please verify your email address before signing in. Check your inbox for the confirmation link.';
        }
        setErrors({ general: friendly });
        setIsLoading(false);
        return;
      }
      
      if (!data?.user) {
        // Unexpected shape; display friendly message
        setErrors({ general: 'Sign-in is taking longer than expected. Please check your internet connection and try again.' });
        setIsLoading(false);
        return;
      }

      // Get user role from profile (cap wait to 1.5s; fall back to selected role)
      let fetchedRole = null;
      try {
        const { role, error: roleError } = await withTimeout(
          getUserRole(data?.user?.id),
          1500
        );
        if (!roleError) fetchedRole = role;
      } catch {
        // TIMEOUT or fetch error: ignore and rely on selected role/user metadata
      }
      // proceed regardless of role fetch result

      // Check if the selected role matches the user's actual role
  const userRole = fetchedRole || data?.user?.user_metadata?.role || formData?.role || 'organization';
      
      // Redirect to appropriate dashboard based on role
      const dashboardRoutes = {
        admin: '/admin-control-center',
        organization: '/organization-dashboard',
        teacher: '/organization-dashboard',
        student: '/organization-dashboard'
      };
      
      navigate(dashboardRoutes?.[userRole] || '/organization-dashboard');
      
    } catch (error) {
      console.error('Login error:', error);
      setErrors({
        general: 'An unexpected error occurred. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" id="panel-login" role="tabpanel" aria-labelledby="login" tabIndex={0}>
      <RoleSelector
        selectedRole={formData?.role}
        onRoleChange={(value) => handleInputChange('role', value)}
        error={errors?.role}
      />
      <Input
        label="Email Address"
        type="email"
        placeholder="Enter your email"
        value={formData?.email}
        onChange={(e) => handleInputChange('email', e?.target?.value)}
        error={errors?.email}
        required
      />
      <Input
        label="Password"
        type={showPassword ? 'text' : 'password'}
        placeholder="Enter your password"
        value={formData?.password}
        onChange={(e) => handleInputChange('password', e?.target?.value)}
        error={errors?.password}
        required
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Checkbox
            label="Show password"
            checked={showPassword}
            onChange={(e) => setShowPassword(e?.target?.checked)}
          />
          <Checkbox
            label="Remember me"
            checked={formData?.rememberMe}
            onChange={(e) => handleInputChange('rememberMe', e?.target?.checked)}
          />
        </div>

        <Link
          to="/forgot-password"
          className="text-sm text-primary hover:text-primary/80 transition-smooth"
        >
          Forgot password?
        </Link>
      </div>
      {errors?.general && (
        <div className="p-3 bg-error/10 border border-error/20 rounded-md">
          <p className="text-sm text-error">{errors?.general}</p>
        </div>
      )}
      <Button
        type="submit"
        variant="default"
        loading={isLoading}
        fullWidth
        iconName="LogIn"
        iconPosition="right"
      >
        Sign In
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        By signing in, you agree to our
        {' '}<Link to="/terms-of-service" className="text-primary hover:text-primary/80 underline-offset-2 hover:underline">Terms of Service</Link>
        {' '}and
        {' '}<Link to="/privacy-policy" className="text-primary hover:text-primary/80 underline-offset-2 hover:underline">Privacy Policy</Link>.
      </p>
    </form>
  );
};

export default LoginForm;