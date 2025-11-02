import React from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';

const ApiKeys = () => {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-foreground mb-6">API Keys</h1>
        <div className="max-w-2xl">
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <div className="flex items-center justify-center mb-3">
              <Icon name="Clock" size={24} className="text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Coming Soon</h2>
            <p className="text-sm text-muted-foreground mt-2">
              API Keys will be available here for secure programmatic access. We’re putting the
              finishing touches on role-based scopes and audit trails.
            </p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <Button variant="outline" iconName="Bell" disabled>
                Notify Me
              </Button>
              <a href="/admin-support" className="inline-block">
                <Button variant="ghost" iconName="HelpCircle">Contact Support</Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeys;
