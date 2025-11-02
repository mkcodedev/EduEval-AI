import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import ProtectedRoute from "components/ProtectedRoute";
import NotFound from "pages/NotFound";
import HomeLanding from './pages/home-landing';
import ContactSupport from './pages/contact-support';
import OrganizationDashboard from './pages/organization-dashboard';
import StudentDashboard from './pages/student-dashboard';
import AdminControlCenter from './pages/admin-control-center';
import AuthenticationPortal from './pages/authentication-portal';
import PricingComparison from './pages/pricing-comparison';
import GoalsPage from './pages/goals';
import PrivacyPolicy from './pages/privacy-policy';
import TermsOfService from './pages/terms-of-service';
import ForgotPassword from './pages/forgot-password';
import ResetPassword from './pages/reset-password';
import OrganizationView from './pages/admin-control-center/organization/OrganizationView';
import OrganizationManage from './pages/admin-control-center/organization/OrganizationManage';
import AdminBulkEmail from './pages/admin-control-center/tools/BulkEmail';
import AdminSystemHealth from './pages/admin-control-center/tools/SystemHealth';
import AdminAuditLogs from './pages/admin-control-center/tools/AuditLogs';
import AdminApiKeys from './pages/admin-control-center/tools/ApiKeys';
import AdminSupport from './pages/admin-control-center/tools/SupportCenter';
import EvaluationsPage from './pages/evaluations';
import TeachersPage from './pages/teachers';
import StudentsPage from './pages/students';
import ReportsPage from './pages/reports';
import OrgSettingsPage from './pages/settings';
import ProfilePage from './pages/profile';
import TeacherReviewPage from './pages/teachers/Review';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<HomeLanding />} />
        <Route path="/home-landing" element={<HomeLanding />} />
        <Route path="/contact-support" element={<ContactSupport />} />
        <Route path="/pricing-comparison" element={<PricingComparison />} />
        <Route path="/goals" element={<GoalsPage />} />
  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
  <Route path="/terms-of-service" element={<TermsOfService />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/authentication-portal" element={<AuthenticationPortal />} />
        
        {/* Protected Routes - Require Authentication */}
        <Route 
          path="/organization-dashboard" 
          element={
            <ProtectedRoute allowedRoles={['organization', 'teacher']}>
              <OrganizationDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/organization-dashboard/:orgId" 
          element={
            <ProtectedRoute allowedRoles={['organization', 'teacher']}>
              <OrganizationDashboard />
            </ProtectedRoute>
          } 
        />
        {/* Convenience alias for teachers */}
        <Route 
          path="/teacher-dashboard" 
          element={
            <ProtectedRoute allowedRoles={['teacher', 'admin']}>
              <OrganizationDashboard />
            </ProtectedRoute>
          } 
        />
        {/* Teacher review workspace */}
        <Route 
          path="/teacher-review/:id" 
          element={
            <ProtectedRoute allowedRoles={['teacher', 'organization', 'admin']}>
              <TeacherReviewPage />
            </ProtectedRoute>
          } 
        />
        {/* Student Dashboard */}
        <Route 
          path="/student-dashboard" 
          element={
            <ProtectedRoute allowedRoles={['student', 'admin']}>
              <StudentDashboard />
            </ProtectedRoute>
          } 
        />
        {/* Organization sub-pages */}
        <Route 
          path="/evaluations" 
          element={
            <ProtectedRoute allowedRoles={['organization', 'teacher', 'student']}>
              <EvaluationsPage />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/teachers" 
          element={
            <ProtectedRoute allowedRoles={['organization']}>
              <TeachersPage />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/students" 
          element={
            <ProtectedRoute allowedRoles={['organization']}>
              <StudentsPage />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/reports" 
          element={
            <ProtectedRoute allowedRoles={['organization']}>
              <ReportsPage />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/settings" 
          element={
            <ProtectedRoute allowedRoles={['organization', 'admin']}>
              <OrgSettingsPage />
            </ProtectedRoute>
          }
        />
        {/* Profile page for all roles */}
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute allowedRoles={['teacher', 'organization', 'admin', 'student']}>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/admin-control-center" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminControlCenter />
            </ProtectedRoute>
          } 
        />
        {/* Admin deep-linked sections */}
        <Route 
          path="/admin-organizations" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminControlCenter />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin-users" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminControlCenter />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin-billing" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminControlCenter />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin-analytics" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminControlCenter />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin-settings" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminControlCenter />
            </ProtectedRoute>
          } 
        />
        {/* Admin tools */}
        <Route 
          path="/admin-bulk-email" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminBulkEmail />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin-system-health" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminSystemHealth />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin-audit-logs" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminAuditLogs />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin-api-keys" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminApiKeys />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin-support" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminSupport />
            </ProtectedRoute>
          } 
        />
        {/* Admin: Organization detail routes */}
        <Route
          path="/admin-organizations/:orgId/view"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <OrganizationView />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-organizations/:orgId/manage"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <OrganizationManage />
            </ProtectedRoute>
          }
        />
        
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
