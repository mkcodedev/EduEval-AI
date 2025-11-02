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
      <div className="bg-card rounded-lg border border-border p-6 h-full flex items-center justify-center text-center">
        <div>
          <Icon name="Sparkles" size={24} className="text-success mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">All clear! No pending assignments. You'll see your next copy here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-foreground">Next Assignment</h3>
        <span className="text-xs px-2 py-0.5 rounded-full bg-warning/10 text-warning">ETA {next.etaMinutes} min</span>
      </div>
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Subject</span>
          <span className="text-sm font-medium text-foreground">{next.subject}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Student</span>
          <span className="text-sm font-medium text-foreground">{next.studentName}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status</span>
          <span className="text-sm font-medium text-foreground">{next.status === 'reviewed' ? 'Reviewed' : 'Assigned'}</span>
        </div>
      </div>
      <Button variant="default" iconName="Pencil" onClick={() => navigate(`/teacher-review/${encodeURIComponent(next.evaluationId)}`)}>
        Review now
      </Button>
    </div>
  );
};

export default NextAssignmentCard;
