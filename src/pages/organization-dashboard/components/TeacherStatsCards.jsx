import React, { useMemo, useState } from 'react';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';
import { getOrgByUserEmail } from '../../../lib/demoContent';
import { loadAssignments, getAssignmentsForTeacher } from '../../../lib/reviewAssignments';

const StatCard = ({ icon, label, value, tone = 'neutral' }) => {
  const toneClasses = {
    neutral: {
      text: 'text-foreground',
      ring: 'ring-muted',
      grad: 'from-muted/40 via-muted/20 to-transparent',
    },
    success: {
      text: 'text-success',
      ring: 'ring-success/20',
      grad: 'from-emerald-500/15 via-emerald-400/10 to-transparent',
    },
    warning: {
      text: 'text-warning',
      ring: 'ring-warning/20',
      grad: 'from-amber-500/15 via-amber-400/10 to-transparent',
    },
    info: {
      text: 'text-primary',
      ring: 'ring-primary/20',
      grad: 'from-blue-500/15 via-blue-400/10 to-transparent',
    },
  }[tone] || {
    text: 'text-foreground',
    ring: 'ring-muted',
    grad: 'from-muted/40 via-muted/20 to-transparent',
  };

  return (
    <div className={`relative overflow-hidden rounded-xl border border-border p-4 bg-card hover:shadow-lg transition-transform duration-200 hover:-translate-y-0.5`}> 
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${toneClasses.grad}`} />
      <div className="relative flex items-center justify-between">
        <div>
          <div className="text-xs text-muted-foreground tracking-wide">{label}</div>
          <div className={`text-3xl font-extrabold ${toneClasses.text} drop-shadow-sm leading-tight`}>{value}</div>
        </div>
        <div className={`h-10 w-10 rounded-full grid place-items-center bg-background/70 ring-2 ${toneClasses.ring}`}>
          <Icon name={icon} size={20} className={toneClasses.text} />
        </div>
      </div>
    </div>
  );
};

const TeacherStatsCards = () => {
  const { user } = useAuth();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const [all] = useState(() => (org ? loadAssignments(org.org_id) : []));
  const mine = useMemo(() => (org && user?.email ? getAssignmentsForTeacher(org.org_id, user.email) : []), [org?.org_id, user?.email, all]);

  const now = new Date();
  const pending = mine.filter((m) => m.status !== 'reviewed');
  const reviewed = mine.length - pending.length;
  const today = mine.filter((m) => new Date(m.assignedAt).toDateString() === now.toDateString());
  const avgEta = mine.length ? Math.round(mine.reduce((s, m) => s + (m.etaMinutes || 5), 0) / mine.length) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard icon="ClipboardList" label="Assigned to me" value={String(mine.length)} tone="info" />
      <StatCard icon="Timer" label="Avg ETA (mins)" value={String(avgEta)} tone="neutral" />
      <StatCard icon="CheckCircle" label="Reviewed" value={String(reviewed)} tone="success" />
      <StatCard icon="Bell" label="Assigned today" value={String(today.length)} tone="warning" />
    </div>
  );
};

export default TeacherStatsCards;
