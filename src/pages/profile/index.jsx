import React, { useMemo, useRef, useState } from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import { useAuth } from '../../contexts/AuthContext';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';
import { getOrgByUserEmail } from '../../lib/demoContent';

const ProfilePage = () => {
  const { user, updatePassword } = useAuth();
  const role = user?.user_metadata?.role || 'teacher';
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const displayName = user?.user_metadata?.name || user?.email || '—';

  const fileRef = useRef(null);
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleAvatarPick = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setAvatarUrl(url);
  };

  const doChangePassword = async () => {
    const pwd = prompt('Enter new password (demo)');
    if (!pwd) return;
    setSaving(true);
    try {
      await updatePassword(pwd);
      alert('Password updated');
    } catch (e) {
      alert('Failed to update password');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole={role} />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Profile</h1>
            <p className="text-sm text-muted-foreground">Manage your personal info and security</p>
          </div>
        </div>

        {/* Top section: avatar + summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="relative overflow-hidden bg-card rounded-xl border border-border p-6 flex items-center hover:shadow-lg transition-transform duration-200 hover:-translate-y-0.5">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-500/10 via-primary/5 to-transparent" />
            <div className="relative flex items-center">
              <div className="relative mr-4">
                <div className="w-20 h-20 rounded-full bg-secondary/20 border border-border overflow-hidden grid place-items-center ring-4 ring-primary/10">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                  ) : (
                    <Icon name="User" size={28} className="text-muted-foreground" />
                  )}
                </div>
                <button
                  className="absolute -bottom-2 -right-2 bg-background border border-border rounded-full p-2 shadow-sm hover:bg-muted transition"
                  onClick={() => fileRef.current?.click()}
                  title="Upload avatar"
                >
                  <Icon name="Camera" size={16} />
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarPick} />
              </div>
              <div>
                <div className="text-lg font-semibold text-foreground">{displayName}</div>
                <div className="text-sm text-muted-foreground">{user?.email}</div>
                <div className="text-xs mt-1 text-muted-foreground capitalize">Role: {role}</div>
                {org && <div className="text-xs text-muted-foreground">Organization: {org.name}</div>}
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <div className="text-sm font-medium text-foreground mb-3">Personal Info</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Full name</div>
                <Input readOnly value={user?.user_metadata?.name || ''} placeholder="—" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Email</div>
                <Input readOnly value={user?.email || ''} placeholder="—" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Role</div>
                <Input readOnly value={role} />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Organization</div>
                <Input readOnly value={org?.name || '—'} />
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <div className="text-sm font-medium text-foreground mb-3">Security</div>
            <p className="text-xs text-muted-foreground mb-3">Change your password and secure your account.</p>
            <Button variant="default" iconName="Lock" onClick={doChangePassword} disabled={saving}>
              {saving ? 'Saving…' : 'Change password'}
            </Button>
          </div>
        </div>

        {/* Preferences (demo) */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-medium text-foreground">Preferences</div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border border-border rounded-md p-3 bg-background/60">
              <div className="text-xs text-muted-foreground mb-1">Theme</div>
              <div className="text-sm text-foreground">System (demo)</div>
            </div>
            <div className="border border-border rounded-md p-3 bg-background/60">
              <div className="text-xs text-muted-foreground mb-1">Notifications</div>
              <div className="text-sm text-foreground">All (demo)</div>
            </div>
            <div className="border border-border rounded-md p-3 bg-background/60">
              <div className="text-xs text-muted-foreground mb-1">Language</div>
              <div className="text-sm text-foreground">English (demo)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
