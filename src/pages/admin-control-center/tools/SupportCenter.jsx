import React from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';

const SupportCenter = () => {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-foreground mb-6">Support Center</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2"><Icon name="Mail" size={18} className="text-primary" /><div className="text-sm font-medium text-muted-foreground">Email</div></div>
            <p className="text-sm text-foreground">support@edueval.ai</p>
            <a href="mailto:support@edueval.ai" className="inline-block mt-3"><Button variant="outline" iconName="Mail">Email Support</Button></a>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2"><Icon name="MessageSquare" size={18} className="text-primary" /><div className="text-sm font-medium text-muted-foreground">Community</div></div>
            <p className="text-sm text-foreground">Join our discussion forum.</p>
            <a href="#" onClick={(e)=>e.preventDefault()} className="inline-block mt-3"><Button variant="outline" iconName="ExternalLink">Open Forum</Button></a>
          </div>
          <div className="bg-card border border-border rounded-lg p-4 md:col-span-2">
            <div className="flex items-center gap-2 mb-2"><Icon name="BookOpen" size={18} className="text-primary" /><div className="text-sm font-medium text-muted-foreground">Docs</div></div>
            <p className="text-sm text-foreground">Browse docs for API and integration guides.</p>
            <a href="#" onClick={(e)=>e.preventDefault()} className="inline-block mt-3"><Button variant="outline" iconName="ExternalLink">Open Docs</Button></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportCenter;
