import React, { useMemo, useState } from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';
import { getOrgByUserEmail } from '../../../lib/demoContent';
import { loadAssignments, getAssignmentsForTeacher } from '../../../lib/reviewAssignments';
import { useNavigate } from 'react-router-dom';

const NextAssignmentCard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const [all] = useState(() => (org ? loadAssignments(org.org_id) : []));
  const mine = useMemo(() => (org && user?.email ? getAssignmentsForTeacher(org.org_id, user.email) : []), [org?.org_id, user?.email, all]);
  const next = mine.find((m) => m.status !== 'reviewed');

  if (!next) {
    return (
      <div className="relative overflow-hidden bg-card rounded-xl border border-border p-6 h-full flex items-center justify-center text-center">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-emerald-400/5 to-transparent" />
        <div className="relative">
          <div className="h-10 w-10 grid place-items-center rounded-full bg-background/70 ring-2 ring-success/20 mx-auto mb-2">
            <Icon name="Sparkles" size={20} className="text-success" />
          </div>
          <p className="text-sm text-muted-foreground">All clear! No pending assignments. You'll see your next copy here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-transform duration-200 hover:-translate-y-0.5">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/10 via-primary/5 to-transparent" />
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 grid place-items-center rounded-full bg-background/70 ring-2 ring-primary/20">
              <Icon name="ClipboardList" size={18} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Next Assignment</h3>
          </div>
          <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-warning/10 text-warning">
            <Icon name="Timer" size={14} /> ETA {next.etaMinutes} min
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          <div className="rounded-md border border-border/60 bg-background/60 p-3">
            <div className="text-xs text-muted-foreground">Subject</div>
            <div className="text-sm font-medium text-foreground">{next.subject}</div>
          </div>
          <div className="rounded-md border border-border/60 bg-background/60 p-3">
            <div className="text-xs text-muted-foreground">Student</div>
            <div className="text-sm font-medium text-foreground">{next.studentName}</div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className={`inline-flex items-center text-xs px-2 py-0.5 rounded-full ${next.status === 'reviewed' ? 'bg-success/10 text-success' : 'bg-info/10 text-primary'}`}>
            <Icon name={next.status === 'reviewed' ? 'CheckCircle' : 'Bell'} size={14} className="mr-1" />
            {next.status === 'reviewed' ? 'Reviewed' : 'Assigned'}
          </span>
          <Button variant="default" iconName="Pencil" onClick={() => navigate(`/teacher-review/${encodeURIComponent(next.evaluationId)}`)}>
            Review now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NextAssignmentCard;
