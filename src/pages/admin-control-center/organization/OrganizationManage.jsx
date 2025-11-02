import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { demoOrganizations } from '../../../lib/demoData';
import { getOrganizationById, upsertOrganization } from '../../../lib/orgService';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import Input from 'components/ui/Input';
import Select from 'components/ui/Select';
import Button from 'components/ui/Button';
import { useToast } from '../../../contexts/ToastContext';
import { useAuth } from '../../../contexts/AuthContext';

const typeOptions = [
  { value: 'Public School', label: 'Public School' },
  { value: 'Private School', label: 'Private School' },
  { value: 'Coaching Institute', label: 'Coaching Institute' },
  { value: 'University', label: 'University' },
];

const statusOptions = [
  { value: 'Trial', label: 'Trial' },
  { value: 'Basic', label: 'Basic' },
  { value: 'Premium', label: 'Premium' },
  { value: 'Enterprise', label: 'Enterprise' },
];

const OrganizationManage = () => {
  const { orgId } = useParams();
  const { show } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [org, setOrg] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: '',
    type: '',
    subscription: 'Trial',
    contact: '',
  });

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        if (orgId === 'new') {
          if (!cancelled) {
            setOrg(null);
            setForm({
              name: '',
              type: '',
              subscription: 'Trial',
              contact: '',
            });
          }
        } else {
          let source = null;
          const { data, error } = await getOrganizationById(orgId);
          if (!error && data) {
            source = data;
          }
          if (!source) {
            source = demoOrganizations.find(o => String(o.id) === String(orgId)) || null;
          }
          if (!cancelled) {
            setOrg(source);
            setForm({
              name: source?.name || '',
              type: source?.type || '',
              subscription: source?.subscription || 'Trial',
              contact: source?.contact || '',
            });
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [orgId]);

  const onChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const onSave = async (e) => {
    e?.preventDefault();
    // Persist to Supabase organizations table; if table missing, still show success and navigate
    const payload = {
      ...(orgId !== 'new' && org?.id ? { id: org.id } : {}),
      name: form.name,
      type: form.type,
      subscription: form.subscription,
      status: (form.subscription || 'Trial').toLowerCase(),
      contact: form.contact,
    };
    const { data, error } = await upsertOrganization(payload);
    if (error) {
      // Fall back to demo success to avoid blocking UX
      show('Saved (demo). DB not available; showing local update.', { type: 'info' });
      navigate(`/admin-organizations/${orgId === 'new' ? 'new' : orgId}/view`);
      return;
    }
    show('Organization saved', { type: 'success' });
    navigate(`/admin-organizations/${data?.id || orgId}/view`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
        <div className="lg:ml-64 p-6 text-center">
          <div className="text-muted-foreground">Loading…</div>
        </div>
      </div>
    );
  }

  if (!org && orgId !== 'new') {
    return (
      <div className="min-h-screen bg-background">
        <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
        <div className="lg:ml-64 p-6">
          <div className="p-4 bg-error/10 border border-error/20 rounded-md">Organization not found.</div>
          <div className="mt-4">
            <Button variant="outline" onClick={() => navigate('/admin-organizations')} iconName="ArrowLeft">Back to Organizations</Button>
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
            <Button variant="outline" size="sm" onClick={() => navigate(-1)} iconName="ArrowLeft" />
            <h1 className="text-2xl font-bold text-foreground">{orgId === 'new' ? 'Add Organization' : 'Manage Organization'}</h1>
          </div>
          <Button variant="default" onClick={onSave} iconName="Save">Save Changes</Button>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Organization Name" value={form.name} onChange={e => onChange('name', e?.target?.value)} required />
            <Select label="Type" value={form.type} onChange={v => onChange('type', v)} options={typeOptions} required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select label="Subscription" value={form.subscription} onChange={v => onChange('subscription', v)} options={statusOptions} />
            <Input label="Primary Contact Email" type="email" value={form.contact} onChange={e => onChange('contact', e?.target?.value)} />
          </div>
          <div className="p-4 bg-warning/10 border border-warning/20 rounded-md text-sm text-warning">
            Demo mode: Changes here are for preview only and are not saved to the server.
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrganizationManage;
