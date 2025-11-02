import React, { useMemo, useState } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import { getOrgByUserEmail, getEvaluationsForOrg } from '../../lib/demoContent';
import Button from 'components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { distributeAssignments, loadAssignments, saveAssignments, getAssignmentsForTeacher } from '../../lib/reviewAssignments';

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
  const evalMap = useMemo(() => {
    const m = new Map();
    (evaluations || []).forEach((e) => m.set(e.id, e));
    return m;
  }, [evaluations]);
  const myAssignments = useMemo(
    () => (org && user?.email ? getAssignmentsForTeacher(org.org_id, user.email) : []),
    [org?.org_id, user?.email, assignments]
  );

  // Filters for teacher view
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all'); // all | pending | reviewed
  const teacherFiltered = useMemo(() => {
    const list = myAssignments || [];
    const q = query.trim().toLowerCase();
    return list.filter((a) => {
      const matchQ = !q || `${a.subject} ${a.studentName}`.toLowerCase().includes(q);
      const isReviewed = a.status === 'reviewed';
      const matchS = status === 'all' || (status === 'pending' && !isReviewed) || (status === 'reviewed' && isReviewed);
      return matchQ && matchS;
    });
  }, [myAssignments, query, status]);

  const handleDistribute = () => {
    if (!org) return;
    const next = distributeAssignments(org, evaluations, 0.2);
    setAssignments(next);
  };
  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole={role} />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Teacher redesigned view */}
        {role === 'teacher' ? (
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-xl border border-border bg-card p-6">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-primary/5 to-transparent" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 grid place-items-center rounded-full bg-background/70 ring-2 ring-primary/20">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                      <path d="M8 6h13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <path d="M8 12h13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <path d="M8 18h13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <path d="M3 6h.01M3 12h.01M3 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <h1 className="text-2xl font-bold text-foreground">My Evaluations</h1>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-info/10 text-primary">Pending: <span className="font-semibold">{myAssignments.filter(a => a.status !== 'reviewed').length}</span></span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success">Reviewed: <span className="font-semibold">{myAssignments.filter(a => a.status === 'reviewed').length}</span></span>
                </div>
              </div>
              <div className="relative mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="rounded-md border border-border/60 bg-background/60 p-2">
                  <div className="text-[11px] text-muted-foreground">Assigned</div>
                  <div className="text-lg font-semibold text-foreground">{myAssignments.length}</div>
                </div>
                <div className="rounded-md border border-border/60 bg-background/60 p-2">
                  <div className="text-[11px] text-muted-foreground">Pending</div>
                  <div className="text-lg font-semibold text-foreground">{myAssignments.filter(a => a.status !== 'reviewed').length}</div>
                </div>
                <div className="rounded-md border border-border/60 bg-background/60 p-2">
                  <div className="text-[11px] text-muted-foreground">Reviewed</div>
                  <div className="text-lg font-semibold text-foreground">{myAssignments.filter(a => a.status === 'reviewed').length}</div>
                </div>
                <div className="rounded-md border border-border/60 bg-background/60 p-2">
                  <div className="text-[11px] text-muted-foreground">Avg ETA</div>
                  <div className="text-lg font-semibold text-foreground">{Math.round((myAssignments.reduce((s, a) => s + (a.etaMinutes || 5), 0) / (myAssignments.length || 1)) || 0)}m</div>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="flex-1">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search subject or student"
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div className="flex items-center gap-2">
                  {['all', 'pending', 'reviewed'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatus(s)}
                      className={`text-xs px-3 py-1 rounded-full border transition ${
                        status === s ? 'bg-primary/10 text-primary border-primary/30' : 'text-muted-foreground border-border hover:bg-muted/30'
                      }`}
                    >
                      {s[0].toUpperCase() + s.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* List */}
            <div className="space-y-3">
              {teacherFiltered.length === 0 ? (
                <div className="relative overflow-hidden rounded-xl border border-border bg-card p-8 text-center">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-emerald-400/5 to-transparent" />
                  <div className="relative">
                    <div className="h-12 w-12 grid place-items-center rounded-full bg-background/70 ring-2 ring-success/20 mx-auto mb-3">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-success">
                        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <p className="text-sm text-muted-foreground">No matching assignments. Try another filter.</p>
                  </div>
                </div>
              ) : (
                teacherFiltered.map((a) => {
                  const isReviewed = a.status === 'reviewed';
                  const pill = isReviewed ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning';
                  const e = evalMap.get(a.evaluationId);
                  return (
                    <div key={a.id} className={`relative overflow-hidden rounded-lg border border-border p-4 hover:shadow-md transition ${isReviewed ? 'bg-success/5' : 'bg-card'}`}>
                      <div className={`absolute left-0 top-0 h-full w-1 ${isReviewed ? 'bg-success/60' : 'bg-primary/40'}`} />
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`h-9 w-9 grid place-items-center rounded-full ring-2 ${isReviewed ? 'ring-success/30' : 'ring-primary/20'} bg-background/80 flex-shrink-0`}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={isReviewed ? 'text-success' : 'text-primary'}>
                              <path d="M4 19h16M4 5h16M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                          </div>
                          <div className="min-w-0">
                            <div className="font-medium text-foreground truncate">{a.subject}</div>
                            <div className="text-xs text-muted-foreground truncate">
                              Student: {a.studentName}
                              {e?.score != null && <span> • Score: {e.score}%</span>}
                              {e?.submitted_at && <span> • Date: {new Date(e.submitted_at).toLocaleDateString()}</span>}
                              <span> • ETA: {a.etaMinutes} min</span>
                            </div>
                            <div className="mt-1">
                              <span className={`inline-flex items-center text-[10px] px-2 py-0.5 rounded-full ${pill}`}>{isReviewed ? 'Reviewed' : 'Assigned'}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          <Button size="sm" variant={isReviewed ? 'outline' : 'default'} iconName="Pencil" onClick={() => navigate(`/teacher-review/${encodeURIComponent(a.evaluationId)}`)}>
                            {isReviewed ? 'Reopen' : 'Review'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ) : (
          // Organization/admin original table view remains
          <>
            <h1 className="text-2xl font-bold text-foreground mb-4">Evaluations</h1>
            {role === 'organization' && (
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
                      </tr>
                    ))}
                    {evaluations.length === 0 && (
                      <tr>
                        <td className="px-4 py-6 text-muted-foreground" colSpan={6}>No data yet</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EvaluationsPage;
