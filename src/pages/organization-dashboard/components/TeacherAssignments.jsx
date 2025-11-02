import React, { useMemo, useState } from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';
import { getOrgByUserEmail } from '../../../lib/demoContent';
import { getAssignmentsForTeacher, loadAssignments } from '../../../lib/reviewAssignments';
import { useNavigate } from 'react-router-dom';

const TeacherAssignments = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const [all, setAll] = useState(() => (org ? loadAssignments(org.org_id) : []));
  const mine = useMemo(() => (org && user?.email ? getAssignmentsForTeacher(org.org_id, user.email) : []), [org?.org_id, user?.email, all]);

  const pending = mine.filter((m) => m.status !== 'reviewed');
  const reviewed = mine.length - pending.length;

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">My Review Assignments</h3>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span>Pending: <span className="text-foreground font-semibold">{pending.length}</span></span>
          <span>Reviewed: <span className="text-foreground font-semibold">{reviewed}</span></span>
        </div>
      </div>

      {mine.length === 0 ? (
        <div className="py-10 text-center">
          <Icon name="Inbox" size={28} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No assignments yet. Your organization will distribute copies for manual verification.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {mine.map((a) => (
            <div key={a.id} className="border border-border rounded-md p-3 flex items-center justify-between">
              <div>
                <div className="font-medium text-foreground">{a.subject}</div>
                <div className="text-xs text-muted-foreground">Student: {a.studentName} • ETA: {a.etaMinutes} min</div>
                <div className="text-xs text-muted-foreground">Status: {a.status === 'reviewed' ? 'Reviewed' : 'Assigned'}</div>
              </div>
              <div>
                <Button size="sm" variant="outline" iconName="Pencil" onClick={() => navigate(`/teacher-review/${encodeURIComponent(a.evaluationId)}`)}>
                  {a.status === 'reviewed' ? 'Reopen' : 'Review'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherAssignments;
