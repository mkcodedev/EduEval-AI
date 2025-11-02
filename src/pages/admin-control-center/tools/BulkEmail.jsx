import React, { useEffect, useState } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../../contexts/AuthContext';
import Input from 'components/ui/Input';
import Select from 'components/ui/Select';
import Button from 'components/ui/Button';
import { useToast } from '../../../contexts/ToastContext';
import { getOrganizations } from '../../../lib/orgService';
// Demo organizations removed; will populate from DB once wired

const BulkEmail = () => {
  const { user } = useAuth();
  const { show } = useToast();
  const [orgOptions, setOrgOptions] = useState([]);
  const [form, setForm] = useState({ subject: '', body: '', orgIds: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await getOrganizations();
  const source = (data && data.length ? data : []);
      setOrgOptions(source.map(o => ({ value: o.id, label: o.name })));
      setLoading(false);
    })();
  }, []);

  const onSubmit = (e) => {
    e?.preventDefault();
    if (!form.subject || !form.body || form.orgIds.length === 0) {
      show('Fill subject, body and pick at least one organization.', { type: 'warning' });
      return;
    }
    // Demo: just show toast
    show(`Queued email to ${form.orgIds.length} organization(s)`, { type: 'success' });
    setForm({ subject: '', body: '', orgIds: [] });
  };

  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-foreground mb-6">Bulk Email</h1>
        <form className="space-y-4 max-w-2xl" onSubmit={onSubmit}>
          <Input label="Subject" value={form.subject} onChange={(e)=>setForm(f=>({...f, subject:e?.target?.value}))} required />
          <div>
            <label className="block text-sm font-medium mb-1 text-foreground">Body</label>
            <textarea className="w-full min-h-[160px] bg-background border border-border rounded-md p-3 text-sm" value={form.body} onChange={(e)=>setForm(f=>({...f, body:e?.target?.value}))} required />
          </div>
          <Select label="Organizations" options={orgOptions} value={form.orgIds} onChange={(val)=>setForm(f=>({...f, orgIds: Array.isArray(val)? val: [val]}))} multiple searchable placeholder={loading? 'Loading...' : 'Select organizations'} />
          <Button type="submit" variant="default" iconName="Mail">Send</Button>
        </form>
      </div>
    </div>
  );
};

export default BulkEmail;
