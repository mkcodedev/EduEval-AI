import React, { useState } from 'react';
import Input from 'components/ui/Input';
import Button from 'components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const { resetPassword } = useAuth();
  const { show } = useToast();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email');
      return;
    }

    setLoading(true);
    const { error } = await resetPassword(email);
    setLoading(false);

    if (error) {
      setError(error?.message || 'Unable to send reset email.');
      return;
    }

    setSent(true);
    show('Password reset email sent. Check your inbox.', { type: 'success' });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card border border-border rounded-lg p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Forgot Password</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Enter your email and we'll send you a secure link to reset your password.
          </p>
        </div>

        {sent ? (
          <div className="space-y-4">
            <div className="p-3 bg-success/10 border border-success/20 rounded-md text-sm text-success">
              If an account exists for {email}, you'll receive a reset link shortly.
            </div>
            <div className="flex items-center justify-between">
              <Link to="/authentication-portal" className="text-primary hover:text-primary/80 text-sm">Back to Sign In</Link>
              <Button variant="outline" onClick={() => setSent(false)}>Send Again</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e?.target?.value)}
              error={error}
              required
            />
            <Button type="submit" variant="default" fullWidth loading={loading} iconName="Mail">
              Send reset link
            </Button>
            <div className="text-center">
              <Link to="/authentication-portal" className="text-primary hover:text-primary/80 text-sm">Back to Sign In</Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
