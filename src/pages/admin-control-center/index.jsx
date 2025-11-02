import React, { useEffect, useMemo, useState } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import MetricsCard from './components/MetricsCard';
import OrganizationTable from './components/OrganizationTable';
import UserOversightTable from './components/UserOversightTable';
import BillingControlsPanel from './components/BillingControlsPanel';
import SystemAnalyticsCharts from './components/SystemAnalyticsCharts';
import AdminSettingsPanel from './components/AdminSettingsPanel';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import { useToast } from '../../contexts/ToastContext';
import { useNavigate, useLocation } from 'react-router-dom';
// Demo data removed. Metrics will default to zeros until wired to live DB.
import seeds from '../../../seeds/seedData.json';
import { getEvaluationsForOrg } from '../../lib/demoContent';

const AdminControlCenter = () => {
  const [activeTab, setActiveTab] = useState('organizations');
  const { user, signOut } = useAuth();
  const { show } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  // Derive top metrics from centralized demo data
  const { orgCount, userCount, totalEvaluations, monthlyRevenue } = useMemo(() => {
    const orgs = Array.isArray(seeds?.organisations) ? seeds.organisations : [];
    const oc = orgs.length;
    const uc = orgs.reduce(
      (sum, org) => sum + (org.teachers?.length || 0) + (org.students?.length || 0) + 1 /* org account */,
      0
    ) + 1 /* platform admin */;
    const te = orgs.reduce((sum, org) => sum + (getEvaluationsForOrg(org)?.length || 0), 0);
    const mr = 0; // Demo: no billing wiring yet
    return { orgCount: oc, userCount: uc, totalEvaluations: te, monthlyRevenue: mr };
  }, []);

  const metricsData = [
    {
      title: 'Total Organizations',
      value: String(orgCount),
      change: '+0%',
      changeType: 'neutral',
      icon: 'Building2',
      trend: 'flat',
    },
    {
      title: 'Active Users',
      value: String(userCount),
      change: '+0%',
      changeType: 'neutral',
      icon: 'Users',
      trend: 'flat',
    },
    {
      title: 'Monthly Evaluations',
      value: String(totalEvaluations),
      change: '+0%',
      changeType: 'neutral',
      icon: 'FileText',
      trend: 'flat',
    },
    {
      title: 'Monthly Revenue',
      value: `$${monthlyRevenue}`,
      change: '+0%',
      changeType: 'neutral',
      icon: 'DollarSign',
      trend: 'flat',
    },
  ];

  const tabs = [
    { id: 'organizations', label: 'Organization Management', icon: 'Building2', route: '/admin-organizations' },
    { id: 'users', label: 'User Oversight', icon: 'Users', route: '/admin-users' },
    { id: 'billing', label: 'Billing Controls', icon: 'CreditCard', route: '/admin-billing' },
    { id: 'analytics', label: 'System Analytics', icon: 'BarChart3', route: '/admin-analytics' },
    { id: 'settings', label: 'Settings', icon: 'Settings', route: '/admin-settings' },
  ];

  // Sync active tab with URL path for deep-linking
  useEffect(() => {
    const path = location.pathname;
    if (path.startsWith('/admin-organizations')) setActiveTab('organizations');
    else if (path.startsWith('/admin-users')) setActiveTab('users');
    else if (path.startsWith('/admin-billing')) setActiveTab('billing');
    else if (path.startsWith('/admin-analytics')) setActiveTab('analytics');
    else if (path.startsWith('/admin-settings')) setActiveTab('settings');
    else if (path.startsWith('/admin-control-center')) setActiveTab('organizations');
  }, [location.pathname]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'organizations':
        return <OrganizationTable />;
      case 'users':
        return <UserOversightTable />;
      case 'billing':
        return <BillingControlsPanel />;
      case 'analytics':
        return <SystemAnalyticsCharts />;
      case 'settings':
        return <AdminSettingsPanel />;
      default:
        return <OrganizationTable />;
    }
  };

  const handleQuickAction = async (action) => {
    if (action === 'report') {
      show('Report generation queued', { type: 'info' });
      return;
    }
    if (action === 'maintenance') {
      show('Maintenance mode toggled (demo)', { type: 'info' });
      return;
    }
    if (action === 'backup') {
      show('System backup started (demo)', { type: 'success' });
      return;
    }
    if (action === 'bulk-email') {
      navigate('/admin-bulk-email');
      return;
    }
    if (action === 'system-health') {
      navigate('/admin-system-health');
      return;
    }
    if (action === 'audit-log') {
      navigate('/admin-audit-logs');
      return;
    }
    if (action === 'api-keys') {
      navigate('/admin-api-keys');
      return;
    }
    if (action === 'support') {
      navigate('/admin-support');
      return;
    }
    if (action === 'logout') {
      localStorage.setItem('auth_intent', 'signout');
      const { error } = await signOut();
      if (!error) navigate('/', { replace: true });
      // Hard redirect fallback to ensure leaving protected area
      setTimeout(() => {
        if (window?.location?.pathname !== '/') {
          window.location.replace('/');
        }
      }, 100);
      return;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
      {/* Main Content */}
      <div className="lg:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 pb-20 lg:pb-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Admin Control Center</h1>
                <p className="text-muted-foreground">
                  Comprehensive platform management and oversight dashboard
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  onClick={() => handleQuickAction('backup')}
                  iconName="Database"
                  iconPosition="left"
                >
                  System Backup
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleQuickAction('maintenance')}
                  iconName="Settings"
                  iconPosition="left"
                >
                  Maintenance Mode
                </Button>
                <Button
                  variant="default"
                  onClick={() => handleQuickAction('report')}
                  iconName="FileText"
                  iconPosition="left"
                >
                  Generate Report
                </Button>
                {/* Removed redundant Sign Out button; sidebar already provides logout */}
              </div>
            </div>
          </div>

          {/* Dashboard Summary (main page only) */}
          {location.pathname === '/admin-control-center' && (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {metricsData?.map((metric, index) => (
                  <MetricsCard
                    key={index}
                    title={metric?.title}
                    value={metric?.value}
                    change={metric?.change}
                    changeType={metric?.changeType}
                    icon={metric?.icon}
                    trend={metric?.trend}
                  />
                ))}
              </div>

              {/* System Status Banner */}
              <div className="bg-success/10 border border-success/20 rounded-lg p-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Icon name="CheckCircle" size={20} className="text-success" />
                  <div>
                    <p className="text-sm font-medium text-success">All Systems Operational</p>
                    <p className="text-xs text-success/80">
                      Last updated: {new Date()?.toLocaleString()} • Uptime: 99.9%
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Tabbed Interface */}
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            {/* Tab Navigation */}
            <div className="border-b border-border">
              <div className="flex overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => {
                      setActiveTab(tab?.id);
                      if (tab?.route) navigate(tab.route);
                    }}
                    className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-smooth border-b-2 ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30'
                    }`}
                  >
                    <Icon name={tab?.icon} size={18} />
                    <span className="hidden sm:inline">{tab?.label}</span>
                    <span className="sm:hidden">{tab?.label?.split(' ')?.[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {renderTabContent()}
            </div>
          </div>

          {/* Quick Actions Footer */}
          <div className="mt-8 bg-card rounded-lg border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/admin-organizations/new/manage')}
                iconName="Plus"
                iconPosition="left"
                className="justify-start"
              >
                Add Organization
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleQuickAction('bulk-email')}
                iconName="Mail"
                iconPosition="left"
                className="justify-start"
              >
                Bulk Email
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleQuickAction('system-health')}
                iconName="Activity"
                iconPosition="left"
                className="justify-start"
              >
                System Health
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleQuickAction('audit-log')}
                iconName="FileSearch"
                iconPosition="left"
                className="justify-start"
              >
                Audit Logs
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleQuickAction('api-keys')}
                iconName="Key"
                iconPosition="left"
                className="justify-start"
              >
                API Keys
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleQuickAction('support')}
                iconName="HelpCircle"
                iconPosition="left"
                className="justify-start"
              >
                Support Center
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminControlCenter;