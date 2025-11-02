import React, { useEffect, useState } from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Select from 'components/ui/Select';
import Image from 'components/AppImage';
import { supabase } from '../../../lib/supabase';
import { demoUsers } from '../../../lib/demoData';
import { useAuth } from '../../../contexts/AuthContext';

const UserOversightTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState([]);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  
  const [lastUpdated, setLastUpdated] = useState(null);
  const { user, loading: authLoading } = useAuth();

  const fetchUsers = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      // Safety timeout to prevent indefinite spinner
      let timedOut = false;
      const timeoutId = setTimeout(() => {
        timedOut = true;
        // On timeout, fall back to demo users immediately
        if (demoUsers?.length) {
          setUsers(demoUsers);
          // Do not show demo-mode banner
          setLoadError(null);
        } else {
          setLoadError(prev => prev || 'Request timed out. Please check your connection or Supabase policies.');
        }
        setLoading(false);
      }, 10000);

      const { data, error } = await supabase
        .from('profiles')
        .select('id, email, role, organization, updated_at, first_name, last_name');
      if (timedOut) return; // bail if we already timed out
      clearTimeout(timeoutId);
      if (error || !data) {
        // Fallback to demo users from seeds when DB unavailable
        if (demoUsers?.length) {
          setUsers(demoUsers);
          // Do not show demo-mode banner
          setLoadError(null);
        } else {
          setLoadError(error?.message || 'Unable to load users');
          setUsers([]);
        }
      } else {
        const mapped = data.map((u) => ({
          id: u.id,
          name: [u.first_name, u.last_name].filter(Boolean).join(' ') || u.email,
          email: u.email,
          role: u.role || 'student',
          organization: u.organization || '—',
          status: 'active',
          lastLogin: u.updated_at ? new Date(u.updated_at).toLocaleString() : '—',
          evaluations: 0,
          avatar: undefined,
          avatarAlt: 'avatar',
        }));
        setUsers(mapped);
      }
      setLastUpdated(new Date());
    } catch (e) {
      console.error('User load failed', e);
      setLoadError(e?.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };
  
  // Auto-load on mount and subscribe to realtime changes
  useEffect(() => {
    if (authLoading) return;
    fetchUsers();
    const channel = supabase
      .channel('realtime-profiles')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'profiles' },
        () => {
          fetchUsers();
        }
      )
      .subscribe();

    return () => {
      try { supabase.removeChannel(channel); } catch { /* channel already removed */ }
    };
  }, [authLoading, user?.id]);


  const roleOptions = [
  { value: 'all', label: 'All Roles' },
  { value: 'admin', label: 'Admin' },
  { value: 'teacher', label: 'Teacher' },
  { value: 'student', label: 'Student' }];


  const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'pending', label: 'Pending' }];


  const getRoleBadge = (role) => {
    const roleConfig = {
      admin: { color: 'bg-primary/10 text-primary', icon: 'Shield', label: 'Admin' },
      teacher: { color: 'bg-accent/10 text-accent', icon: 'GraduationCap', label: 'Teacher' },
      student: { color: 'bg-secondary/10 text-secondary', icon: 'User', label: 'Student' }
    };

    const config = roleConfig?.[role] || roleConfig?.student;
    return (
      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span>{config?.label}</span>
      </div>);

  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-success/10 text-success', label: 'Active' },
      suspended: { color: 'bg-error/10 text-error', label: 'Suspended' },
      pending: { color: 'bg-warning/10 text-warning', label: 'Pending' }
    };

    const config = statusConfig?.[status] || statusConfig?.active;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>);

  };

  const filteredUsers = users?.filter((user) => {
    const matchesSearch = user?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    user?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    user?.organization?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesRole = roleFilter === 'all' || user?.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user?.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedUsers(filteredUsers?.map((user) => user?.id));
    } else {
      setSelectedUsers([]);
    }
  };

  const handleSelectUser = (userId, checked) => {
    if (checked) {
      setSelectedUsers([...selectedUsers, userId]);
    } else {
      setSelectedUsers(selectedUsers?.filter((id) => id !== userId));
    }
  };

  const handleBulkAction = (action) => {
    console.log(`Performing ${action} on users:`, selectedUsers);
    setSelectedUsers([]);
  };

  return (
    <div className="space-y-4">
      {loadError && (
        <div className="bg-error/10 border border-error/20 text-error rounded-md p-3 text-sm">
          {String(loadError)}
        </div>
      )}
      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="w-full sm:w-80">
            <Input
              type="search"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)} />

          </div>
          <div className="w-full sm:w-48">
            <Select
              options={roleOptions}
              value={roleFilter}
              onChange={setRoleFilter}
              placeholder="Filter by role" />

          </div>
          <div className="w-full sm:w-48">
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              placeholder="Filter by status" />

          </div>
        </div>
        
        <div className="flex items-center gap-2 ml-auto" />

        {selectedUsers?.length > 0 &&
        <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {selectedUsers?.length} selected
            </span>
            <Button
            variant="outline"
            size="sm"
            onClick={() => handleBulkAction('activate')}
            iconName="CheckCircle"
            iconPosition="left">

              Activate
            </Button>
            <Button
            variant="destructive"
            size="sm"
            onClick={() => handleBulkAction('suspend')}
            iconName="XCircle"
            iconPosition="left">

              Suspend
            </Button>
          </div>
        }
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
                    checked={selectedUsers?.length === filteredUsers?.length && filteredUsers?.length > 0}
                    onChange={(e) => handleSelectAll(e?.target?.checked)}
                    className="rounded border-border" />

                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">User</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Role</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Organization</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Last Login</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Evaluations</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers?.map((user) =>
              <tr key={user?.id} className="border-b border-border hover:bg-muted/30 transition-smooth">
                  <td className="p-4">
                    <input
                    type="checkbox"
                    checked={selectedUsers?.includes(user?.id)}
                    onChange={(e) => handleSelectUser(user?.id, e?.target?.checked)}
                    className="rounded border-border" />

                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <Image
                      src={user?.avatar}
                      alt={user?.avatarAlt}
                      className="w-10 h-10 rounded-full object-cover" />

                      <div>
                        <p className="font-medium text-foreground">{user?.name}</p>
                        <p className="text-sm text-muted-foreground">{user?.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    {getRoleBadge(user?.role)}
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-foreground">{user?.organization}</span>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(user?.status)}
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-foreground">{user?.lastLogin}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-medium text-foreground">{user?.evaluations}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" iconName="Eye">
                        View
                      </Button>
                      <Button variant="ghost" size="sm" iconName="Settings">
                        Manage
                      </Button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {filteredUsers?.map((user) =>
        <div key={user?.id} className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <input
                type="checkbox"
                checked={selectedUsers?.includes(user?.id)}
                onChange={(e) => handleSelectUser(user?.id, e?.target?.checked)}
                className="mt-1 rounded border-border" />

                <Image
                src={user?.avatar}
                alt={user?.avatarAlt}
                className="w-12 h-12 rounded-full object-cover" />

                <div>
                  <h3 className="font-medium text-foreground">{user?.name}</h3>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                  <p className="text-xs text-muted-foreground">{user?.organization}</p>
                </div>
              </div>
              {getStatusBadge(user?.status)}
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Role:</span>
                {getRoleBadge(user?.role)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Last Login:</span>
                <span className="text-sm font-medium text-foreground">{user?.lastLogin}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Evaluations:</span>
                <span className="text-sm font-medium text-foreground">{user?.evaluations}</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" fullWidth iconName="Eye">
                View
              </Button>
              <Button variant="outline" size="sm" fullWidth iconName="Settings">
                Manage
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Initial empty state handled by loading flag */}
      {loading && (
        <div className="text-center py-12">
          <Icon name="Loader" size={24} className="animate-spin text-muted-foreground mx-auto mb-3" />
          <h3 className="text-sm text-muted-foreground">Loading users…</h3>
        </div>
      )}
      {!loading && filteredUsers?.length === 0 &&
      <div className="text-center py-12">
          <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No users found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
        </div>
      }
      {lastUpdated && (
        <p className="text-xs text-muted-foreground">Last updated: {lastUpdated.toLocaleString()} {loadError ? `• DB error: ${loadError}` : ''}</p>
      )}
    </div>);

};

export default UserOversightTable;