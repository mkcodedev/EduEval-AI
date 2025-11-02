import React, { useEffect, useState } from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Select from 'components/ui/Select';
import { getOrganizations, upsertOrganization } from '../../../lib/orgService';
import seeds from '../../../../seeds/seedData.json';
import { getEvaluationsForOrg } from '../../../lib/demoContent';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../contexts/ToastContext';
import { useNavigate } from 'react-router-dom';

const OrganizationTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrgs, setSelectedOrgs] = useState([]);

  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  
  const [lastUpdated, setLastUpdated] = useState(null);
  const navigate = useNavigate();
  const { show } = useToast();
  const { user, loading: authLoading } = useAuth();

  const fetchOrganizations = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      // Safety timeout to prevent indefinite spinner
      let timedOut = false;
      const timeoutId = setTimeout(() => {
        timedOut = true;
        // On timeout, fall back to demo data immediately
        const fallback = Array.isArray(seeds?.organisations)
          ? seeds.organisations.map((org) => ({
              id: org.org_id,
              name: org.name,
              type: 'school',
              status: 'active',
              subscription: 'Trial',
              users: (org.teachers?.length || 0) + (org.students?.length || 0) + 1,
              evaluations: getEvaluationsForOrg(org)?.length || 0,
              revenue: '$0/month',
              joinDate: '—',
              contact: org.email || '—',
            }))
          : [];
        if (fallback.length) {
          setOrganizations(fallback);
          setLoadError(null);
        } else {
          setLoadError(prev => prev || 'Request timed out. Please check your connection or Supabase policies.');
        }
        setLoading(false);
      }, 10000);

      const { data, error } = await getOrganizations();
      if (timedOut) return; // bail if we already timed out
      clearTimeout(timeoutId);
      if (error || !data) {
        // Fallback to demo data from seeds when DB unavailable
        const fallback = Array.isArray(seeds?.organisations)
          ? seeds.organisations.map((org) => ({
              id: org.org_id,
              name: org.name,
              type: 'school',
              status: 'active',
              subscription: 'Trial',
              users: (org.teachers?.length || 0) + (org.students?.length || 0) + 1,
              evaluations: getEvaluationsForOrg(org)?.length || 0,
              revenue: '$0/month',
              joinDate: '—',
              contact: org.email || '—',
            }))
          : [];
        if (fallback.length) {
          setOrganizations(fallback);
          setLoadError(null);
        } else {
          setLoadError(error?.message || 'Unable to load from database.');
          setOrganizations([]);
        }
      } else {
        const mapped = data.map(o => ({
          id: o.id,
          name: o.name,
          type: o.type || '—',
          status: o.is_active === false ? 'suspended' : 'active',
          subscription: o.subscription_tier ? capitalize(o.subscription_tier) : 'Trial',
          users: o.users ?? 0,
          evaluations: o.evaluations ?? 0,
          revenue: o.revenue ?? '$0/month',
          joinDate: o.created_at ? new Date(o.created_at).toLocaleDateString() : (o.join_date || '—'),
          contact: o.email || o.contact || '—',
        }));
        setOrganizations(mapped);
      }
      setLastUpdated(new Date());
    } catch (e) {
      console.error('Org load failed', e);
      setLoadError(e?.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  const capitalize = (s) => (typeof s === 'string' && s.length ? s[0].toUpperCase() + s.slice(1) : s);

  // Auto-load on mount and subscribe to realtime changes
  useEffect(() => {
    if (authLoading) return;
    fetchOrganizations();
    const channel = supabase
      .channel('realtime-organizations')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'organizations' },
        () => {
          // Re-fetch to keep mapping consistent
          fetchOrganizations();
        }
      )
      .subscribe();

    return () => {
      try { supabase.removeChannel(channel); } catch { /* noop: channel may already be removed */ }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, user?.id]);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'suspended', label: 'Suspended' },
    { value: 'trial', label: 'Trial' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-success/10 text-success', label: 'Active' },
      suspended: { color: 'bg-error/10 text-error', label: 'Suspended' },
      trial: { color: 'bg-warning/10 text-warning', label: 'Trial' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.active;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const getSubscriptionBadge = (subscription) => {
    const subConfig = {
      'Enterprise': { color: 'bg-primary/10 text-primary', icon: 'Crown' },
      'Premium': { color: 'bg-accent/10 text-accent', icon: 'Star' },
      'Basic': { color: 'bg-secondary/10 text-secondary', icon: 'Circle' },
      'Trial': { color: 'bg-muted/10 text-muted-foreground', icon: 'Clock' }
    };
    
    const config = subConfig?.[subscription] || subConfig?.Basic;
    return (
      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span>{subscription}</span>
      </div>
    );
  };

  const filteredOrganizations = organizations?.filter(org => {
    const matchesSearch = org?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         org?.contact?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesStatus = statusFilter === 'all' || org?.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedOrgs(filteredOrganizations?.map(org => org?.id));
    } else {
      setSelectedOrgs([]);
    }
  };

  const handleSelectOrg = (orgId, checked) => {
    if (checked) {
      setSelectedOrgs([...selectedOrgs, orgId]);
    } else {
      setSelectedOrgs(selectedOrgs?.filter(id => id !== orgId));
    }
  };

  const handleBulkAction = async (action) => {
    const status = action === 'activate' ? 'active' : action === 'suspend' ? 'suspended' : null;
    if (!status || selectedOrgs.length === 0) return;
    // Optimistic update
    setOrganizations((prev) => prev.map((o) => selectedOrgs.includes(o.id) ? { ...o, status } : o));
    try {
      // Try to persist each change; ignore failures (demo-friendly)
      await Promise.all(selectedOrgs.map((id) => upsertOrganization({ id, status })));
      show(`${status === 'active' ? 'Activated' : 'Suspended'} ${selectedOrgs.length} organization(s)`, { type: 'success' });
    } catch {
      show('Updated locally (demo) — database not available.', { type: 'info' });
    } finally {
      setSelectedOrgs([]);
    }
  };

  return (
    <div className="space-y-4">
      {loadError && (
        <div className="bg-error/10 border border-error/20 text-error rounded-md p-3 text-sm">
          {String(loadError)}
        </div>
      )}
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="w-full sm:w-80">
            <Input
              type="search"
              placeholder="Search organizations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
            />
          </div>
          <div className="w-full sm:w-48">
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              placeholder="Filter by status"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2 ml-auto" />

        {selectedOrgs?.length > 0 && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {selectedOrgs?.length} selected
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('activate')}
              iconName="CheckCircle"
              iconPosition="left"
            >
              Activate
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleBulkAction('suspend')}
              iconName="XCircle"
              iconPosition="left"
            >
              Suspend
            </Button>
          </div>
        )}
      </div>
      {/* Desktop Table */}
      <div className="hidden lg:block bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-left p-4">
                  <input
                    type="checkbox"
                    checked={selectedOrgs?.length === filteredOrganizations?.length && filteredOrganizations?.length > 0}
                    onChange={(e) => handleSelectAll(e?.target?.checked)}
                    className="rounded border-border"
                  />
                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Organization</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Subscription</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Users</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Evaluations</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Revenue</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrganizations?.map((org) => (
                <tr key={org?.id} className="border-b border-border hover:bg-muted/30 transition-smooth">
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedOrgs?.includes(org?.id)}
                      onChange={(e) => handleSelectOrg(org?.id, e?.target?.checked)}
                      className="rounded border-border"
                    />
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-foreground">{org?.name}</p>
                      <p className="text-sm text-muted-foreground">{org?.type}</p>
                      <p className="text-xs text-muted-foreground">{org?.contact}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(org?.status)}
                  </td>
                  <td className="p-4">
                    {getSubscriptionBadge(org?.subscription)}
                  </td>
                  <td className="p-4">
                    <span className="font-medium text-foreground">{org?.users}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-medium text-foreground">{org?.evaluations?.toLocaleString()}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-medium text-foreground">{org?.revenue}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        iconName="Eye"
                        onClick={() => navigate(`/admin-organizations/${org?.id}/view`)}
                      >
                        View
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        iconName="Settings"
                        onClick={() => navigate(`/admin-organizations/${org?.id}/manage`)}
                      >
                        Manage
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {filteredOrganizations?.map((org) => (
          <div key={org?.id} className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  checked={selectedOrgs?.includes(org?.id)}
                  onChange={(e) => handleSelectOrg(org?.id, e?.target?.checked)}
                  className="mt-1 rounded border-border"
                />
                <div>
                  <h3 className="font-medium text-foreground">{org?.name}</h3>
                  <p className="text-sm text-muted-foreground">{org?.type}</p>
                </div>
              </div>
              {getStatusBadge(org?.status)}
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Subscription:</span>
                {getSubscriptionBadge(org?.subscription)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Users:</span>
                <span className="text-sm font-medium text-foreground">{org?.users}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Evaluations:</span>
                <span className="text-sm font-medium text-foreground">{org?.evaluations?.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Revenue:</span>
                <span className="text-sm font-medium text-foreground">{org?.revenue}</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                fullWidth 
                iconName="Eye"
                onClick={() => navigate(`/admin-organizations/${org?.id}/view`)}
              >
                View
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                fullWidth 
                iconName="Settings"
                onClick={() => navigate(`/admin-organizations/${org?.id}/manage`)}
              >
                Manage
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Initial empty state handled by loading flag */}
      {loading && (
        <div className="text-center py-12">
          <Icon name="Loader" size={24} className="animate-spin text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">Loading organizations…</p>
        </div>
      )}
      {!loading && filteredOrganizations?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Building2" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No organizations found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
        </div>
      )}
      {lastUpdated && (
        <p className="text-xs text-muted-foreground">Last updated: {lastUpdated.toLocaleString()} {loadError ? `• DB error: ${loadError}` : ''}</p>
      )}
    </div>
  );
};

export default OrganizationTable;