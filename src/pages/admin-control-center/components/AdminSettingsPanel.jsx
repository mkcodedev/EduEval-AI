import React from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import { useAuth } from '../../../contexts/AuthContext';

const AdminSettingsPanel = () => {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="User" size={20} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Profile</span>
          </div>
          <div className="space-y-3">
            <Input label="Email" value={user?.email || ''} readOnly />
            <Input label="Role" value={user?.user_metadata?.role || 'admin'} readOnly />
          </div>
        </div>
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Shield" size={20} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Security</span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">Password resets are handled via the Forgot/Reset Password flow.</p>
          <Button variant="outline" iconName="KeyRound">Manage Password</Button>
        </div>
      </div>
      <div className="bg-card rounded-lg border border-border p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="Settings" size={20} className="text-primary" />
          <span className="text-sm font-medium text-muted-foreground">Preferences</span>
        </div>
        <p className="text-sm text-muted-foreground">Organization-wide admin settings can be added here later.</p>
      </div>
    </div>
  );
};

export default AdminSettingsPanel;
