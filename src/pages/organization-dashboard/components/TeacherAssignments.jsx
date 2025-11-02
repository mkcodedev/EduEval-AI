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
    <div className="relative overflow-hidden bg-card rounded-xl border border-border p-6">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-primary/5 to-transparent" />
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 grid place-items-center rounded-full bg-background/70 ring-2 ring-primary/20">
              <Icon name="ListChecks" size={18} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">My Review Assignments</h3>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-info/10 text-primary">
              <Icon name="Clock" size={12} /> Pending: <span className="font-semibold">{pending.length}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success">
              <Icon name="CheckCircle" size={12} /> Reviewed: <span className="font-semibold">{reviewed}</span>
            </span>
          </div>
        </div>

        {mine.length === 0 ? (
          <div className="py-10 text-center">
            <Icon name="Inbox" size={28} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No assignments yet. Your organization will distribute copies for manual verification.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {mine.map((a) => {
              const isReviewed = a.status === 'reviewed';
              return (
                <div
                  key={a.id}
                  className={`group relative overflow-hidden border border-border rounded-lg p-3 flex items-center justify-between hover:shadow-md transition-transform duration-200 hover:-translate-y-0.5 ${
                    isReviewed ? 'bg-success/5' : 'bg-background/60'
                  }`}
                >
                  <div className={`absolute left-0 top-0 h-full w-1 ${isReviewed ? 'bg-success/60' : 'bg-primary/40'}`} />
                  <div className="flex items-center gap-3">
                    <div className={`h-9 w-9 grid place-items-center rounded-full ring-2 ${isReviewed ? 'ring-success/30' : 'ring-primary/20'} bg-card/80`}>
                      <Icon name={isReviewed ? 'CheckCircle' : 'FileCheck'} size={16} className={isReviewed ? 'text-success' : 'text-primary'} />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{a.subject}</div>
                      <div className="text-xs text-muted-foreground">Student: {a.studentName} • ETA: {a.etaMinutes} min</div>
                      <div className="mt-1">
                        <span className={`inline-flex items-center text-[10px] px-2 py-0.5 rounded-full ${isReviewed ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                          <Icon name={isReviewed ? 'BadgeCheck' : 'Bell'} size={12} className="mr-1" />
                          {isReviewed ? 'Reviewed' : 'Assigned'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Button size="sm" variant={isReviewed ? 'outline' : 'default'} iconName="Pencil" onClick={() => navigate(`/teacher-review/${encodeURIComponent(a.evaluationId)}`)}>
                      {isReviewed ? 'Reopen' : 'Review'}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherAssignments;
