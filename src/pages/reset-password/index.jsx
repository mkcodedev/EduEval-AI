import React, { useState } from 'react';
import Input from 'components/ui/Input';
import Button from 'components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { Link, useNavigate } from 'react-router-dom';

const ResetPassword = () => {
  const { updatePassword } = useAuth();
  const { show } = useToast();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setError('');
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    const { error } = await updatePassword(password);
    setLoading(false);
    if (error) {
      setError(error?.message || 'Unable to update password.');
      return;
    }
    show('Password updated. Please sign in.', { type: 'success' });
    navigate('/authentication-portal', { replace: true });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card border border-border rounded-lg p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reset Password</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Enter your new password below. This link is valid for a limited time.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="New Password"
            type="password"
            placeholder="Enter a new password"
            value={password}
            onChange={(e) => setPassword(e?.target?.value)}
            required
          />
          <Input
            label="Confirm New Password"
            type="password"
            placeholder="Re-enter new password"
            value={confirm}
            onChange={(e) => setConfirm(e?.target?.value)}
            error={error}
            required
          />
          <Button type="submit" variant="default" fullWidth loading={loading} iconName="KeyRound">
            Update password
          </Button>
          <div className="text-center">
            <Link to="/authentication-portal" className="text-primary hover:text-primary/80 text-sm">Back to Sign In</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
