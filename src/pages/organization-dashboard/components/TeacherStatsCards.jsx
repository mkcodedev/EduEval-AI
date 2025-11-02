import React, { useMemo, useState } from 'react';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';
import { getOrgByUserEmail } from '../../../lib/demoContent';
import { loadAssignments, getAssignmentsForTeacher } from '../../../lib/reviewAssignments';

const StatCard = ({ icon, label, value, tone = 'neutral' }) => {
  const toneClass = {
    neutral: 'text-foreground',
    success: 'text-success',
    warning: 'text-warning',
    info: 'text-primary',
  }[tone] || 'text-foreground';
  const bgClass = {
    neutral: 'bg-muted/30',
    success: 'bg-success/10',
    warning: 'bg-warning/10',
    info: 'bg-primary/10',
  }[tone] || 'bg-muted/30';
  return (
    <div className={`rounded-lg border border-border p-4 ${bgClass}`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className={`text-2xl font-bold ${toneClass}`}>{value}</div>
        </div>
        <Icon name={icon} size={22} className={toneClass} />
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
