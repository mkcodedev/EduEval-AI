import React, { useMemo } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import { getOrgByUserEmail, getTeachersForOrg } from '../../lib/demoContent';

const TeachersPage = () => {
  const { user } = useAuth();
  const role = user?.user_metadata?.role || 'organization';
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const teachers = useMemo(() => getTeachersForOrg(org), [org]);
  return (
    <div className="min-h-screen bg-background">
  <ContextSwitcher isAuthenticated={!!user} userRole={role} />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-foreground mb-4">Teachers</h1>
        <div className="bg-card border border-border rounded-md overflow-hidden">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total: {teachers.length}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="text-left px-4 py-2">Name</th>
                  <th className="text-left px-4 py-2">Email</th>
                  <th className="text-left px-4 py-2">Subject</th>
                  <th className="text-left px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((t) => (
                  <tr key={t.id} className="border-t border-border">
                    <td className="px-4 py-2">{t.name}</td>
                    <td className="px-4 py-2">{t.email}</td>
                    <td className="px-4 py-2">{t.subject}</td>
                    <td className="px-4 py-2 capitalize">{t.status}</td>
                  </tr>
                ))}
                {teachers.length === 0 && (
                  <tr>
                    <td className="px-4 py-6 text-muted-foreground" colSpan={4}>No data yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeachersPage;
