import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getOrganizationById } from '../../../lib/orgService';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import { useAuth } from '../../../contexts/AuthContext';

const OrganizationView = () => {
  const { orgId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [org, setOrg] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      if (orgId === 'new') {
        setOrg(null);
        setLoading(false);
        return;
      }
      const { data, error } = await getOrganizationById(orgId);
      if (!mounted) return;
      if (error || !data) {
        setOrg(null);
      } else {
        setOrg({
          id: data.id,
          name: data.name,
          type: data.type || '—',
          status: (data.status || 'trial').toLowerCase(),
          subscription: data.subscription || 'Trial',
          users: data.users ?? 0,
          evaluations: data.evaluations ?? 0,
          revenue: data.revenue ?? '$0/month',
          joinDate: data.join_date || '—',
          contact: data.contact || '—',
        });
      }
      setLoading(false);
    })();
    return () => { mounted = false; };
  }, [orgId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
        <div className="lg:ml-64 p-6 text-center">
          <Icon name="Loader" size={24} className="animate-spin text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">Loading organization…</p>
        </div>
      </div>
    );
  }

  if (!org) {
    return (
      <div className="min-h-screen bg-background">
        <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
        <div className="lg:ml-64 p-6">
          <div className="bg-error/10 border border-error/20 rounded-md p-4">
            <p className="text-error">Organization not found.</p>
          </div>
          <div className="mt-4">
            <Button variant="outline" onClick={() => navigate('/admin-organizations')} iconName="ArrowLeft">
              Back to Organizations
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" onClick={() => navigate('/admin-organizations')} iconName="ArrowLeft" />
            <h1 className="text-2xl font-bold text-foreground">Organization Details</h1>
          </div>
          <Link to={`/admin-organizations/${org.id}/manage`}>
            <Button variant="default" iconName="Settings">Manage</Button>
          </Link>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="text-sm text-muted-foreground">Name</div>
            <div className="text-lg font-semibold text-foreground">{org.name}</div>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="text-sm text-muted-foreground">Type</div>
            <div className="text-lg font-semibold text-foreground">{org.type}</div>
          </div>
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="text-sm text-muted-foreground">Status</div>
            <div className="text-lg font-semibold text-warning">{org.subscription}</div>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[{label:'Users',value:org.users},{label:'Evaluations',value:org.evaluations},{label:'Revenue',value:org.revenue},{label:'Joined',value:org.joinDate}].map((m,idx)=>(
            <div key={idx} className="bg-card rounded-lg border border-border p-4">
              <div className="text-sm text-muted-foreground">{m.label}</div>
              <div className="text-xl font-bold text-foreground">{m.value}</div>
            </div>
          ))}
        </div>

        {/* Contact card */}
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="Mail" size={18} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Primary Contact</span>
          </div>
          <div className="text-foreground">{org.contact}</div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationView;
