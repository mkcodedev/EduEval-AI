import React, { useMemo } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';

const Row = ({ts,actor,action,target}) => (
  <tr className="border-b border-border">
    <td className="p-3 text-sm text-muted-foreground">{ts}</td>
    <td className="p-3 text-sm text-foreground">{actor}</td>
    <td className="p-3 text-sm text-foreground">{action}</td>
    <td className="p-3 text-sm text-muted-foreground">{target}</td>
  </tr>
);

const AuditLogs = () => {
  const { user } = useAuth();
  const data = useMemo(() => ([
    { ts: new Date().toLocaleString(), actor: user?.email || 'admin', action: 'login', target: 'admin portal' },
    { ts: new Date(Date.now()-600000).toLocaleString(), actor: user?.email || 'admin', action: 'view', target: 'organizations' },
  ]), [user]);

  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-foreground mb-6">Audit Logs</h1>
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="p-3 text-left text-xs text-muted-foreground">Timestamp</th>
                <th className="p-3 text-left text-xs text-muted-foreground">Actor</th>
                <th className="p-3 text-left text-xs text-muted-foreground">Action</th>
                <th className="p-3 text-left text-xs text-muted-foreground">Target</th>
              </tr>
            </thead>
            <tbody>
              {data.map((r,i)=> <Row key={i} {...r} />)}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-6 flex items-center gap-1"><Icon name="Info" size={14} /> Demo logs only. For real logs, connect your event pipeline.</p>
      </div>
    </div>
  );
};

export default AuditLogs;
