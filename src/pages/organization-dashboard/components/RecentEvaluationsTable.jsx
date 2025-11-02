import React, { useMemo } from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';
import { getOrgByUserEmail, getEvaluationsForOrg } from '../../../lib/demoContent';
 

const RecentEvaluationsTable = () => {
  const { user } = useAuth();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const evaluations = useMemo(() => getEvaluationsForOrg(org).slice(0, 10), [org]);


  // Reserved for future: selection and status badges

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Recent Evaluations</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Track and manage your evaluation submissions
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" iconName="Filter" iconPosition="left">
              Filter
            </Button>
            <Button variant="outline" iconName="Download" iconPosition="left">
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block">
        {evaluations.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No evaluations yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="text-left px-4 py-2">Student</th>
                  <th className="text-left px-4 py-2">Subject</th>
                  <th className="text-left px-4 py-2">Teacher</th>
                  <th className="text-left px-4 py-2">Score</th>
                  <th className="text-left px-4 py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {evaluations.map((e) => (
                  <tr key={e.id} className="border-t border-border">
                    <td className="px-4 py-2">{e.studentName}</td>
                    <td className="px-4 py-2">{e.subject}</td>
                    <td className="px-4 py-2">{e.teacherName}</td>
                    <td className="px-4 py-2">{e.score}%</td>
                    <td className="px-4 py-2">{new Date(e.submitted_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden p-4">
        {evaluations.length === 0 ? (
          <div className="p-6 text-center text-muted-foreground bg-muted/30 rounded-lg">No evaluations yet.</div>
        ) : (
          <div className="space-y-3">
            {evaluations.map((e) => (
              <div key={e.id} className="bg-card border border-border rounded-md p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{e.studentName}</span>
                  <span className="text-xs text-muted-foreground">{new Date(e.submitted_at).toLocaleDateString()}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  <div>Subject: {e.subject}</div>
                  <div>Teacher: {e.teacherName}</div>
                  <div>Score: {e.score}%</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-border">
        <p className="text-sm text-muted-foreground text-center">Showing {evaluations.length} items</p>
      </div>
    </div>);

};

export default RecentEvaluationsTable;