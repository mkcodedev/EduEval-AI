import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../../../contexts/ToastContext';
import Input from 'components/ui/Input';
import Button from 'components/ui/Button';
import Select from 'components/ui/Select';
import { Checkbox } from 'components/ui/Checkbox';
import RoleSelector from './RoleSelector';
import { useAuth } from '../../../contexts/AuthContext';
import { upsertUserProfile } from '../../../lib/userProfile';

const RegisterForm = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const { show } = useToast();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    organization: '',
    phoneNumber: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const organizationOptions = [
    { value: 'university', label: 'University / College' },
    { value: 'exam-board', label: 'Exam Board / Council' },
    { value: 'government', label: 'Government / Public Body' },
    { value: 'professional', label: 'Professional Body / Certification' },
    { value: 'training', label: 'Corporate L&D / Training' },
    { value: 'school', label: 'School / K-12' },
    { value: 'other', label: 'Other Organization' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.firstName?.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData?.lastName?.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData?.role) {
      newErrors.role = 'Please select your role';
    }
    
    if ((formData?.role === 'teacher' || formData?.role === 'student') && !formData?.organization) {
      newErrors.organization = 'Please select your organization';
    }
    
    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      // Sign up with Supabase
      const { data, error } = await signUp({
        email: formData?.email,
        password: formData?.password,
        metadata: {
          first_name: formData?.firstName,
          last_name: formData?.lastName,
          role: formData?.role,
          phone_number: formData?.phoneNumber,
          organization: formData?.organization,
        },
      });

      if (error) {
        setErrors({
          general: error.message || 'Registration failed. Please try again.'
        });
        setIsLoading(false);
        return;
      }

      // Create user profile in the profiles table
      if (data?.user) {
        await upsertUserProfile(data.user.id, {
          first_name: formData?.firstName,
          last_name: formData?.lastName,
          role: formData?.role,
          phone_number: formData?.phoneNumber,
          organization: formData?.organization,
          email: formData?.email,
        });
      }

      // If email confirmation is enabled, session may be null; notify user on signup
      if (!data?.session) {
        show('Registration successful. Please check your email to verify your account.', { type: 'info', duration: 3000 });
      }

      // Redirect to appropriate dashboard based on role
      const dashboardRoutes = {
        admin: '/admin-control-center',
        organization: '/organization-dashboard',
        teacher: '/organization-dashboard',
        student: '/organization-dashboard'
      };
      
      navigate(dashboardRoutes?.[formData?.role] || '/organization-dashboard');
      
    } catch (error) {
      console.error('Registration error:', error);
      setErrors({
        general: 'An unexpected error occurred. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const shouldShowOrganization = formData?.role === 'teacher' || formData?.role === 'student';

  return (
    <form onSubmit={handleSubmit} className="space-y-6" id="panel-register" role="tabpanel" aria-labelledby="register" tabIndex={0}>
      <RoleSelector
        selectedRole={formData?.role}
        onRoleChange={(value) => handleInputChange('role', value)}
        error={errors?.role}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="First Name"
          type="text"
          placeholder="Enter your first name"
          value={formData?.firstName}
          onChange={(e) => handleInputChange('firstName', e?.target?.value)}
          error={errors?.firstName}
          required
        />
        
        <Input
          label="Last Name"
          type="text"
          placeholder="Enter your last name"
          value={formData?.lastName}
          onChange={(e) => handleInputChange('lastName', e?.target?.value)}
          error={errors?.lastName}
          required
        />
      </div>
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
        label="Phone Number"
        type="tel"
        placeholder="Enter your phone number"
        value={formData?.phoneNumber}
        onChange={(e) => handleInputChange('phoneNumber', e?.target?.value)}
        error={errors?.phoneNumber}
      />
      {shouldShowOrganization && (
        <Select
          label="Organization"
          description="Select the university or exam‑conducting organization you're affiliated with"
          options={organizationOptions}
          value={formData?.organization}
          onChange={(value) => handleInputChange('organization', value)}
          error={errors?.organization}
          required
          searchable
          placeholder="Choose your organization..."
        />
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Password"
          type="password"
          placeholder="Create a password"
          value={formData?.password}
          onChange={(e) => handleInputChange('password', e?.target?.value)}
          error={errors?.password}
          description="Minimum 8 characters"
          required
        />
        
        <Input
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          value={formData?.confirmPassword}
          onChange={(e) => handleInputChange('confirmPassword', e?.target?.value)}
          error={errors?.confirmPassword}
          required
        />
      </div>
      <Checkbox
        label="I agree to the Terms of Service and Privacy Policy"
        checked={formData?.agreeToTerms}
        onChange={(e) => handleInputChange('agreeToTerms', e?.target?.checked)}
        error={errors?.agreeToTerms}
        required
      />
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
        iconName="UserPlus"
        iconPosition="right"
      >
        Create Account
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        By creating an account, you agree to our
        {' '}<Link to="/terms-of-service" className="text-primary hover:text-primary/80 underline-offset-2 hover:underline">Terms of Service</Link>
        {' '}and
        {' '}<Link to="/privacy-policy" className="text-primary hover:text-primary/80 underline-offset-2 hover:underline">Privacy Policy</Link>.
      </p>
    </form>
  );
};

export default RegisterForm;