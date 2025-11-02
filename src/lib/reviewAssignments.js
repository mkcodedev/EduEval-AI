// Local assignment engine for demo: distribute ~20% of evaluations to teachers
// Persistence via localStorage per org

import { getTeachersForOrg } from './demoContent';

const keyFor = (orgId) => `assignments::${orgId}`;

export const loadAssignments = (orgId) => {
  if (!orgId) return [];
  try {
    const raw = localStorage.getItem(keyFor(orgId));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveAssignments = (orgId, items) => {
  if (!orgId) return;
  try {
    localStorage.setItem(keyFor(orgId), JSON.stringify(items || []));
  } catch {}
};

export const upsertAssignments = (orgId, updates) => {
  const current = loadAssignments(orgId);
  const map = new Map(current.map((a) => [a.evaluationId, a]));
  for (const u of updates) map.set(u.evaluationId, { ...map.get(u.evaluationId), ...u });
  const next = Array.from(map.values());
  saveAssignments(orgId, next);
  return next;
};

export const distributeAssignments = (org, evaluations, ratio = 0.2) => {
  if (!org) return [];
  const orgId = org.org_id;
  const teachers = getTeachersForOrg(org);
  const evals = Array.isArray(evaluations) ? evaluations : [];
  if (!teachers.length || !evals.length) {
    saveAssignments(orgId, []);
    return [];
  }
  const target = Math.max(1, Math.ceil(evals.length * ratio));
  const shuffled = [...evals].sort(() => Math.random() - 0.5).slice(0, target);
  const newAssn = shuffled.map((e, i) => {
    const t = teachers[i % teachers.length];
    return {
      id: `A-${e.id}`,
      evaluationId: e.id,
      orgId,
      studentName: e.studentName,
      subject: e.subject,
      teacherEmail: t.email,
      teacherName: t.name,
      status: 'assigned', // assigned | reviewed
      etaMinutes: 5,
      assignedAt: new Date().toISOString(),
    };
  });
  saveAssignments(orgId, newAssn);
  return newAssn;
};

export const getAssignmentsForTeacher = (orgId, teacherEmail) => {
  return loadAssignments(orgId).filter((a) => a.teacherEmail === teacherEmail);
};

export const markReviewed = (orgId, evaluationId) => {
  const list = loadAssignments(orgId);
  const next = list.map((a) => (a.evaluationId === evaluationId ? { ...a, status: 'reviewed', reviewedAt: new Date().toISOString() } : a));
  saveAssignments(orgId, next);
  return next;
};
