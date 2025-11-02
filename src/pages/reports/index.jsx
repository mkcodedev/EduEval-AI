import React, { useMemo } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import { getOrgByUserEmail, getReportSummaryForOrg } from '../../lib/demoContent';

const ReportsPage = () => {
  const { user } = useAuth();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const summary = useMemo(() => getReportSummaryForOrg(org), [org]);
  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole="organization" />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-foreground mb-4">Reports</h1>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-card border border-border rounded-md p-4">
            <p className="text-xs text-muted-foreground">Total Evaluations</p>
            <p className="text-2xl font-semibold">{summary.totalEvaluations}</p>
          </div>
          <div className="bg-card border border-border rounded-md p-4">
            <p className="text-xs text-muted-foreground">Average Score</p>
            <p className="text-2xl font-semibold">{summary.averageScore}%</p>
          </div>
          <div className="bg-card border border-border rounded-md p-4">
            <p className="text-xs text-muted-foreground">Subjects Tracked</p>
            <p className="text-2xl font-semibold">{Object.keys(summary.bySubject || {}).length}</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-md overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <span className="text-sm text-muted-foreground">Evaluations by Subject</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="text-left px-4 py-2">Subject</th>
                  <th className="text-left px-4 py-2">Count</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(summary.bySubject || {}).map(([subject, count]) => (
                  <tr key={subject} className="border-t border-border">
                    <td className="px-4 py-2">{subject}</td>
                    <td className="px-4 py-2">{count}</td>
                  </tr>
                ))}
                {Object.keys(summary.bySubject || {}).length === 0 && (
                  <tr>
                    <td className="px-4 py-6 text-muted-foreground" colSpan={2}>No data yet</td>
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

export default ReportsPage;
