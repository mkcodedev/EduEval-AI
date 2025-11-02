import React, { useMemo } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import { getOrgByUserEmail, getEvaluationsForOrg } from '../../lib/demoContent';
import Icon from 'components/AppIcon';

const Stat = ({ label, value, tone = 'neutral' }) => {
  const toneClasses = {
    neutral: { text: 'text-foreground', ring: 'ring-muted/20', grad: 'from-muted/40 via-muted/20 to-transparent' },
    success: { text: 'text-success', ring: 'ring-success/20', grad: 'from-emerald-500/15 via-emerald-400/10 to-transparent' },
    info: { text: 'text-primary', ring: 'ring-primary/20', grad: 'from-blue-500/15 via-blue-400/10 to-transparent' },
    warning: { text: 'text-warning', ring: 'ring-warning/20', grad: 'from-amber-500/15 via-amber-400/10 to-transparent' },
  }[tone] || { text: 'text-foreground', ring: 'ring-muted/20', grad: 'from-muted/40 via-muted/20 to-transparent' };

  return (
    <div className="relative overflow-hidden rounded-xl border border-border p-4 bg-card hover:shadow-lg transition-transform duration-200 hover:-translate-y-0.5">
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${toneClasses.grad}`} />
      <div className="relative">
        <div className="text-xs text-muted-foreground tracking-wide">{label}</div>
        <div className={`text-3xl font-extrabold ${toneClasses.text} drop-shadow-sm leading-tight`}>{value}</div>
      </div>
    </div>
  );
};

const StudentDashboard = () => {
  const { user } = useAuth();
  const role = user?.user_metadata?.role || 'student';
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const all = useMemo(() => getEvaluationsForOrg(org), [org]);
  const mine = useMemo(() => (user?.email ? all.filter(e => e.studentEmail === user.email) : []), [all, user?.email]);

  const total = mine.length;
  const avg = total ? Math.round(mine.reduce((a, b) => a + (b.score || 0), 0) / total) : 0;
  const last = mine.slice().sort((a,b) => new Date(b.submitted_at) - new Date(a.submitted_at))[0];
  const bestBySubject = mine.reduce((acc, e) => { acc[e.subject] = Math.max(acc[e.subject] || 0, e.score || 0); return acc; }, {});
  const bestSubject = Object.entries(bestBySubject).sort((a,b) => b[1]-a[1])[0]?.[0] || '—';

  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole={role} />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-card p-6 mb-6">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-500/10 via-primary/5 to-transparent" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 grid place-items-center rounded-full bg-background/70 ring-2 ring-primary/20">
                <Icon name="GraduationCap" size={18} className="text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Student Dashboard</h1>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Welcome</p>
              <p className="text-lg font-semibold text-foreground">{user?.user_metadata?.name || user?.email || '—'}</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Stat label="My Evaluations" value={String(total)} tone="info" />
          <Stat label="Average Score" value={`${avg}%`} tone="success" />
          <Stat label="Best Subject" value={bestSubject} tone="neutral" />
          <Stat label="Last Score" value={last ? `${last.score}%` : '—'} tone="warning" />
        </div>

        {/* Recent Results */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Recent Results</span>
            <span className="text-xs text-muted-foreground">Showing {Math.min(mine.length, 10)} of {mine.length}</span>
          </div>
          {/* Desktop table */}
          <div className="hidden lg:block">
            {mine.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">No evaluations yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-muted/50 text-muted-foreground">
                    <tr>
                      <th className="text-left px-4 py-2">Subject</th>
                      <th className="text-left px-4 py-2">Teacher</th>
                      <th className="text-left px-4 py-2">Score</th>
                      <th className="text-left px-4 py-2">Date</th>
                      <th className="text-left px-4 py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mine.slice(0,10).map((e) => (
                      <tr key={e.id} className="border-t border-border">
                        <td className="px-4 py-2">{e.subject}</td>
                        <td className="px-4 py-2">{e.teacherName}</td>
                        <td className="px-4 py-2">{e.score}%</td>
                        <td className="px-4 py-2">{new Date(e.submitted_at).toLocaleDateString()}</td>
                        <td className="px-4 py-2">
                          <span className="text-xs px-2 py-1 rounded-full bg-info/10 text-primary">AI-checked</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          {/* Mobile list */}
          <div className="lg:hidden p-4">
            {mine.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground bg-muted/30 rounded-lg">No evaluations yet.</div>
            ) : (
              <div className="space-y-3">
                {mine.slice(0,10).map((e) => (
                  <div key={e.id} className="bg-card border border-border rounded-md p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{e.subject}</span>
                      <span className="text-xs text-muted-foreground">{new Date(e.submitted_at).toLocaleDateString()}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <div>Teacher: {e.teacherName}</div>
                      <div>Score: {e.score}%</div>
                      <div><span className="text-primary">AI-checked</span></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
