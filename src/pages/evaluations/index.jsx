import React, { useMemo, useState } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import { getOrgByUserEmail, getEvaluationsForOrg } from '../../lib/demoContent';
import Button from 'components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { distributeAssignments, loadAssignments, saveAssignments } from '../../lib/reviewAssignments';

const EvaluationsPage = () => {
  const { user } = useAuth();
  const role = user?.user_metadata?.role || 'organization';
  const navigate = useNavigate();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const evaluations = useMemo(() => getEvaluationsForOrg(org), [org]);
  const [assignments, setAssignments] = useState(() => (org ? loadAssignments(org.org_id) : []));
  const assignedMap = useMemo(() => {
    const m = new Map();
    for (const a of assignments) m.set(a.evaluationId, a);
    return m;
  }, [assignments]);

  const handleDistribute = () => {
    if (!org) return;
    const next = distributeAssignments(org, evaluations, 0.2);
    setAssignments(next);
  };
  return (
    <div className="min-h-screen bg-background">
  <ContextSwitcher isAuthenticated={!!user} userRole={role} />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-foreground mb-4">Evaluations</h1>
        {role !== 'teacher' && (
          <div className="mb-4">
            <Button variant="outline" iconName="Shuffle" onClick={handleDistribute}>
              Distribute manual review (20%)
            </Button>
          </div>
        )}
        <div className="bg-card border border-border rounded-md overflow-hidden">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total: {evaluations.length}</span>
            <span className="text-xs text-muted-foreground">Assigned for manual review: {assignments.length}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="text-left px-4 py-2">Student</th>
                  <th className="text-left px-4 py-2">Subject</th>
                  <th className="text-left px-4 py-2">Teacher</th>
                  <th className="text-left px-4 py-2">Score</th>
                  <th className="text-left px-4 py-2">Date</th>
                  <th className="text-left px-4 py-2">Manual Review</th>
                  {role === 'teacher' && <th className="text-left px-4 py-2">Actions</th>}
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
                    <td className="px-4 py-2">
                      {assignedMap.has(e.id) ? (
                        <span className="text-xs px-2 py-1 rounded-full bg-warning/10 text-warning">
                          Assigned to {assignedMap.get(e.id)?.teacherName} • ETA 5m
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">AI-checked</span>
                      )}
                    </td>
                    {role === 'teacher' && (
                      <td className="px-4 py-2">
                        <Button
                          size="sm"
                          variant="outline"
                          iconName="Pencil"
                          onClick={() => navigate(`/teacher-review/${encodeURIComponent(e.id)}`)}
                        >
                          Review
                        </Button>
                      </td>
                    )}
                  </tr>
                ))}
                {evaluations.length === 0 && (
                  <tr>
                    <td className="px-4 py-6 text-muted-foreground" colSpan={role === 'teacher' ? 7 : 6}>No data yet</td>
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

export default EvaluationsPage;
