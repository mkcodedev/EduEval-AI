import React, { useEffect, useMemo, useState } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import { getOrgByUserEmail, getEvaluationsForOrg } from '../../lib/demoContent';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import { markReviewed } from '../../lib/reviewAssignments';

// Simple helper: create mock OCR findings per evaluation
const buildAIFindings = (evaluation) => {
  if (!evaluation) return [];
  const base = [
    { q: 'Q1', max: 10, ai: 7, reason: 'Correct approach, minor calculation slip' },
    { q: 'Q2', max: 10, ai: 9, reason: 'Accurate and well explained' },
    { q: 'Q3', max: 10, ai: 6, reason: 'Partially correct, missing final step' },
    { q: 'Q4', max: 10, ai: 8, reason: 'Good reasoning, concise answer' },
    { q: 'Q5', max: 10, ai: 7, reason: 'Correct formula, minor notation issues' },
  ];
  // Slightly shuffle scores by subject for variety
  const offset = evaluation.subject.length % 3;
  return base.map((b, idx) => ({
    id: `${evaluation.id}-${idx + 1}`,
    question: b.q,
    maxMarks: b.max,
    aiMarks: Math.max(0, Math.min(b.max, b.ai + (idx % 2 === 0 ? offset : -offset))),
    teacherMarks: null,
    comment: '',
    aiReason: b.reason,
  }));
};

const TeacherReviewPage = () => {
  const { user } = useAuth();
  const role = user?.user_metadata?.role || 'teacher';
  const navigate = useNavigate();
  const { id } = useParams();

  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const allEvals = useMemo(() => getEvaluationsForOrg(org), [org]);
  const evaluation = useMemo(() => allEvals.find((e) => e.id === id) || allEvals[0], [allEvals, id]);

  const [findings, setFindings] = useState(() => buildAIFindings(evaluation));
  const [status, setStatus] = useState('ai-checked'); // ai-checked | teacher-reviewed | finalized

  useEffect(() => {
    setFindings(buildAIFindings(evaluation));
  }, [evaluation?.id]);

  const totalAIMarks = findings.reduce((sum, f) => sum + (f.aiMarks || 0), 0);
  const totalTeacherMarks = findings.reduce((sum, f) => sum + (f.teacherMarks ?? f.aiMarks ?? 0), 0);
  const totalMax = findings.reduce((sum, f) => sum + (f.maxMarks || 0), 0);

  const saveDraft = () => {
    // In demo mode, we keep it local; in real mode, persist to DB here.
    setStatus('teacher-reviewed');
  };

  const finalizeCopy = () => {
    // Persist final marks + comments, generate marked PDF server-side in real deployment.
    setStatus('finalized');
    try {
      if (org?.org_id && evaluation?.id) markReviewed(org.org_id, evaluation.id);
    } catch {}
  };

  const updateFinding = (fid, patch) => {
    setFindings((prev) => prev.map((f) => (f.id === fid ? { ...f, ...patch } : f)));
  };

  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole={role} />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Teacher Review</h1>
            <p className="text-sm text-muted-foreground">Verify AI-evaluated copy and add marks/comments</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" iconName="ArrowLeft" onClick={() => navigate(-1)}>Back</Button>
            <Button variant="outline" iconName="Save" onClick={saveDraft}>Save Draft</Button>
            <Button variant="default" iconName="CheckCircle" onClick={finalizeCopy}>Finalize Marked Copy</Button>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="text-xs text-muted-foreground">Student</div>
            <div className="text-base font-semibold text-foreground">{evaluation?.studentName || '—'}</div>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="text-xs text-muted-foreground">Subject</div>
            <div className="text-base font-semibold text-foreground">{evaluation?.subject || '—'}</div>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="text-xs text-muted-foreground">AI Total</div>
            <div className="text-base font-semibold text-foreground">{totalAIMarks}/{totalMax}</div>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="text-xs text-muted-foreground">Teacher Total</div>
            <div className="text-base font-semibold text-foreground">{totalTeacherMarks}/{totalMax}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Document preview (demo placeholder) */}
          <div className="bg-card rounded-lg border border-border p-4">
            <h3 className="text-lg font-semibold text-foreground mb-3">Scanned Copy Preview</h3>
            <div className="aspect-[3/4] w-full bg-muted/30 rounded-md border border-dashed border-border flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">PDF/Image preview (demo)</p>
                <p className="text-xs text-muted-foreground">Marked copy will be generated on finalize</p>
              </div>
            </div>
          </div>

          {/* Right: OCR + AI findings with teacher adjustments */}
          <div className="bg-card rounded-lg border border-border p-4">
            <h3 className="text-lg font-semibold text-foreground mb-3">AI Findings (OCR)</h3>
            <div className="space-y-4">
              {findings.map((f) => (
                <div key={f.id} className="border border-border rounded-md p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-foreground">{f.question}</div>
                    <div className="text-xs text-muted-foreground">Max: {f.maxMarks}</div>
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">AI: {f.aiMarks} • {f.aiReason}</div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex-1">
                      <Input
                        type="number"
                        min={0}
                        max={f.maxMarks}
                        placeholder="Teacher marks"
                        value={f.teacherMarks ?? ''}
                        onChange={(e) => updateFinding(f.id, { teacherMarks: Math.max(0, Math.min(Number(e.target.value || 0), f.maxMarks)) })}
                      />
                    </div>
                    <div className="flex-1">
                      <Input
                        type="text"
                        placeholder="Comment (why marks)"
                        value={f.comment}
                        onChange={(e) => updateFinding(f.id, { comment: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">Will annotate: highlight mistakes and add comment on marked copy</div>
                </div>
              ))}
              {findings.length === 0 && (
                <div className="text-sm text-muted-foreground">No detected questions for this copy.</div>
              )}
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="mt-6 text-xs text-muted-foreground">Status: {status.replace('-', ' ')}</div>
      </div>
    </div>
  );
};

export default TeacherReviewPage;
