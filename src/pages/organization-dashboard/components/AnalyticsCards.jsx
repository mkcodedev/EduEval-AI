import React, { useMemo } from 'react';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';
import { getOrgByUserEmail, getEvaluationsForOrg, getTeachersForOrg, getStudentsForOrg } from '../../../lib/demoContent';

// Show neutral placeholders instead of hard-coded demo numbers
const AnalyticsCards = () => {
  const { user } = useAuth();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const evals = useMemo(() => getEvaluationsForOrg(org), [org]);
  const teachers = useMemo(() => getTeachersForOrg(org), [org]);
  const students = useMemo(() => getStudentsForOrg(org), [org]);

  const averageScore = useMemo(() => {
    if (!evals.length) return '—';
    const avg = Math.round(evals.reduce((a, b) => a + b.score, 0) / evals.length);
    return `${avg}%`;
  }, [evals]);

  const items = [
    { id: 1, title: 'Total Evaluations', value: String(evals.length || '—'), icon: 'FileText', iconColor: 'text-blue-600', iconBg: 'bg-blue-100', description: `${org?.name || ''}` },
    { id: 2, title: 'Average Score', value: averageScore, icon: 'Target', iconColor: 'text-purple-600', iconBg: 'bg-purple-100', description: 'Last 30 days' },
    { id: 3, title: 'Active Teachers', value: String(teachers.length || '—'), icon: 'Users', iconColor: 'text-orange-600', iconBg: 'bg-orange-100', description: 'Current roster' },
    { id: 4, title: 'Students', value: String(students.length || '—'), icon: 'GraduationCap', iconColor: 'text-emerald-600', iconBg: 'bg-emerald-100', description: 'Enrolled' },
    { id: 5, title: 'Subjects', value: String(new Set(evals.map(e => e.subject)).size || '—'), icon: 'BookOpen', iconColor: 'text-blue-700', iconBg: 'bg-blue-100', description: 'Tracked' },
    { id: 6, title: 'Recent Activity', value: evals.length ? 'Active' : '—', icon: 'Activity', iconColor: 'text-green-700', iconBg: 'bg-green-100', description: 'Last 30 days' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <div key={item.id} className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 ${item.iconBg} rounded-lg flex items-center justify-center`}>
              <Icon name={item.icon} size={24} className={item.iconColor} />
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">{item.title}</h3>
              <p className="text-2xl font-bold text-foreground mt-1">{item.value ?? '—'}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default AnalyticsCards;