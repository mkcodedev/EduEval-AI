import React, { useMemo } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import { getOrgByUserEmail, getOrgDisplay } from '../../lib/demoContent';

const OrgSettingsPage = () => {
  const { user } = useAuth();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const display = useMemo(() => getOrgDisplay(org), [org]);
  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole="organization" />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-foreground mb-4">Organization Settings</h1>
        <div className="bg-card border border-border rounded-md p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Organization</p>
              <p className="text-lg font-semibold">{display?.name || '—'}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-lg font-semibold">{display?.email || '—'}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Teachers</p>
              <p className="text-lg font-semibold">{display?.teacherCount ?? 0}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Students</p>
              <p className="text-lg font-semibold">{display?.studentCount ?? 0}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Subjects (configured)</p>
              <p className="text-lg font-semibold">{display?.subjects ?? 0}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrgSettingsPage;
