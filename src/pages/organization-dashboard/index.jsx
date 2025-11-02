import React, { useEffect, useMemo, useState } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import PDFUploadInterface from './components/PDFUploadInterface';
import RecentEvaluationsTable from './components/RecentEvaluationsTable';
import TeamManagementPanel from './components/TeamManagementPanel';
import TeacherStatsCards from './components/TeacherStatsCards';
import RealTimeStatusUpdates from './components/RealTimeStatusUpdates';
import EvaluationHistoryArchive from './components/EvaluationHistoryArchive';
import { useParams } from 'react-router-dom';
import { getOrganizationById } from '../../lib/orgService';
import ManualReviewQueue from './components/ManualReviewQueue';
import TeacherAssignments from './components/TeacherAssignments';
import NextAssignmentCard from './components/NextAssignmentCard';

const OrganizationDashboard = () => {
  const { user } = useAuth();
  const role = useMemo(() => user?.user_metadata?.role || 'organization', [user]);
  const { orgId } = useParams();
  const [orgName, setOrgName] = useState('');
  const [, setUsingDemo] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadOrg() {
      // If an orgId is provided, try Supabase first
      if (orgId) {
        const { data, error } = await getOrganizationById(orgId);
        if (!error && data && isMounted) {
          setOrgName(data?.name || '');
          setUsingDemo(false);
          return;
        }
      }
      // No demo fallback; leave blank name
      if (isMounted) {
        setOrgName('');
        setUsingDemo(false);
      }
    }
    loadOrg();
    return () => { isMounted = false; };
  }, [orgId]);
  return (
    <div className="min-h-screen bg-background">
  <ContextSwitcher isAuthenticated={!!user} userRole={role} />
      
      {/* Main Content */}
      <div className="lg:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 pb-20 lg:pb-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">{role === 'teacher' ? 'Teacher Dashboard' : 'Organization Dashboard'}</h1>
                {role === 'teacher' ? (
                  <p className="text-muted-foreground mt-2">
                    Review your assigned copies, finalize marked PDFs, and track your progress
                  </p>
                ) : (
                  <p className="text-muted-foreground mt-2">
                    Manage your evaluation workflows, team, and analytics
                  </p>
                )}
                {/* No demo note when live DB is not available */}
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Welcome back!</p>
                <p className="text-lg font-semibold text-foreground">{role === 'teacher' ? (user?.user_metadata?.name || user?.email || '—') : (orgName || '—')}</p>
              </div>
            </div>
          </div>

          {/* Analytics Cards */}
            <div className="mb-8">
              {role === 'teacher' ? <TeacherStatsCards /> : <AnalyticsCards />}
            </div>

          {/* Main Grid Layout */}
          {(role === 'organization' || role === 'admin') ? (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
              {/* Left Column - PDF Upload (organizations only) */}
              <div className="xl:col-span-2">
                <PDFUploadInterface />
              </div>
              {/* Right Column - Real-time Updates */}
              <div className="xl:col-span-1">
                <RealTimeStatusUpdates />
              </div>
            </div>
          ) : (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
                <div className="xl:col-span-2">
                  <NextAssignmentCard />
                </div>
                <div className="xl:col-span-1">
                  <RealTimeStatusUpdates />
                </div>
              </div>
          )}

          {/* Recent Evaluations */}
          <div className="mb-8">
            <RecentEvaluationsTable />
          </div>

          {/* Lower grid: role-specific */}
          {role === 'teacher' ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div>
                <TeacherAssignments />
              </div>
              <div>
                <EvaluationHistoryArchive />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Team Management */}
              <div>
                <TeamManagementPanel />
              </div>
              
              {/* Manual Review Queue / Evaluation History */}
              <div className="space-y-8">
                <ManualReviewQueue />
                <EvaluationHistoryArchive />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrganizationDashboard;