// Demo content generator: builds per-organization data from seeds
// ensuring data is kept within each organization (no cross-mixing)
import seeds from '../../seeds/seedData.json';
import config from '../../seeds/demoConfig.json';

const SUBJECTS = [
  'Mathematics',
  'Science',
  'English',
  'History',
  'Geography',
  'Computer Science',
  'Economics',
  'Biology',
  'Chemistry',
  'Physics',
];

export const getOrgByUserEmail = (email) => {
  if (!email) return null;
  const e = email.toLowerCase();
  // org account
  for (const org of seeds.organisations || []) {
    if (org.email?.toLowerCase() === e) return org;
    // teacher or student under org
    if ((org.teachers || []).some((t) => t.email?.toLowerCase() === e)) return org;
    if ((org.students || []).some((s) => s.email?.toLowerCase() === e)) return org;
  }
  return null;
};

export const getTeachersForOrg = (org) => {
  if (!org) return [];
  return (org.teachers || []).map((t, i) => ({
    id: `T-${org.org_id}-${i + 1}`,
    name: t.name || t.email,
    email: t.email,
    subject: SUBJECTS[i % SUBJECTS.length],
    status: 'active',
  }));
};

export const getStudentsForOrg = (org) => {
  if (!org) return [];
  return (org.students || []).map((s, i) => ({
    id: `S-${org.org_id}-${i + 1}`,
    name: s.name || s.email,
    email: s.email,
    cohort: `Cohort ${2025 - (i % 3)}`,
    status: 'active',
  }));
};

const randBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const recentDate = (days = 30) => {
  const now = new Date();
  const d = new Date(now.getTime() - randBetween(0, days) * 24 * 60 * 60 * 1000);
  return d.toISOString();
};

export const getEvaluationsForOrg = (org) => {
  if (!org) return [];
  const orgCfg = config[org.org_id] || config.default || { subjectCount: 4, studentsCount: 5 };
  const subjects = SUBJECTS.slice(0, Math.min(orgCfg.subjectCount || 4, SUBJECTS.length));
  const students = (org.students || []).slice(0, Math.min(orgCfg.studentsCount || 5, (org.students || []).length));
  const teachers = org.teachers || [];
  const rows = [];
  let id = 1;
  for (let si = 0; si < students.length; si++) {
    const s = students[si];
    for (let sj = 0; sj < subjects.length; sj++) {
      const subject = subjects[sj];
      const teacher = teachers.length ? teachers[(si + sj) % teachers.length] : null;
      rows.push({
        id: `E-${org.org_id}-${id++}`,
        orgId: org.org_id,
        organization: org.name,
        studentEmail: s.email,
        studentName: s.name || s.email,
        teacherEmail: teacher?.email || '',
        teacherName: teacher?.name || teacher?.email || '—',
        subject,
        score: randBetween(62, 98),
        status: 'graded',
        submitted_at: recentDate(30),
      });
    }
  }
  return rows;
};

export const getReportSummaryForOrg = (org) => {
  const evals = getEvaluationsForOrg(org);
  const total = evals.length;
  const avg = total ? Math.round(evals.reduce((a, b) => a + b.score, 0) / total) : 0;
  const bySubject = {};
  for (const e of evals) bySubject[e.subject] = (bySubject[e.subject] || 0) + 1;
  return { totalEvaluations: total, averageScore: avg, bySubject };
};

export const getOrgDisplay = (org) => {
  if (!org) return null;
  return {
    id: org.org_id,
    name: org.name,
    email: org.email,
    teacherCount: (org.teachers || []).length,
    studentCount: (org.students || []).length,
    subjects: (config[org.org_id]?.subjectCount || config.default?.subjectCount || 4),
  };
};
