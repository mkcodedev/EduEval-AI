import React, { useMemo, useState } from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { distributeAssignments, loadAssignments } from '../../../lib/reviewAssignments';
import { getOrgByUserEmail, getEvaluationsForOrg } from '../../../lib/demoContent';
import { useAuth } from '../../../contexts/AuthContext';

const ManualReviewQueue = () => {
  const { user } = useAuth();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const evaluations = useMemo(() => getEvaluationsForOrg(org), [org]);
  const [items, setItems] = useState(() => (org ? loadAssignments(org.org_id) : []));

  const handleDistribute = () => {
    const next = distributeAssignments(org, evaluations, 0.2);
    setItems(next);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Manual Review Queue</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{items.length} assigned</span>
          <Button size="sm" variant="outline" iconName="Shuffle" onClick={handleDistribute}>
            Distribute 20%
          </Button>
        </div>
      </div>
      {items.length === 0 ? (
        <div className="py-10 text-center">
          <Icon name="Inbox" size={28} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No manual review assignments yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {items.map((a) => (
            <div key={a.id} className="border border-border rounded-md p-3">
              <div className="flex items-center justify-between mb-1">
                <div className="font-medium text-foreground">{a.subject}</div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${a.status === 'reviewed' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                  {a.status === 'reviewed' ? 'Reviewed' : 'Assigned'}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">Student: {a.studentName}</div>
              <div className="text-xs text-muted-foreground">Teacher: {a.teacherName}</div>
              <div className="text-xs text-muted-foreground">ETA: {a.etaMinutes} min</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManualReviewQueue;
