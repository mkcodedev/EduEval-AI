import React, { useMemo, useState } from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';
import { getOrgByUserEmail, getTeachersForOrg } from '../../../lib/demoContent';
 

const TeamManagementPanel = () => {
  const [activeTab, setActiveTab] = useState('members');
  const { user } = useAuth();
  const org = useMemo(() => getOrgByUserEmail(user?.email), [user?.email]);
  const teamMembers = useMemo(() => getTeachersForOrg(org), [org]);
  const pendingInvitations = [];


  // Reserved for future: status badges and role colors

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Team Management</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your organization's teaching staff
            </p>
          </div>
          <Button variant="default" iconName="UserPlus" iconPosition="left">
            Invite Member
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted/30 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('members')}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'members' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`
            }>

            Team Members ({teamMembers?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('invitations')}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'invitations' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`
            }>

            Pending Invitations ({pendingInvitations?.length || 0})
          </button>
        </div>
      </div>
      {/* Team Members Tab */}
      {activeTab === 'members' &&
      <div className="p-6">
          {/* Desktop View */}
          <div className="hidden lg:block">
            {teamMembers.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">No team members yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-muted/50 text-muted-foreground">
                    <tr>
                      <th className="text-left px-4 py-2">Name</th>
                      <th className="text-left px-4 py-2">Email</th>
                      <th className="text-left px-4 py-2">Subject</th>
                      <th className="text-left px-4 py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teamMembers.map((m) => (
                      <tr key={m.id} className="border-t border-border">
                        <td className="px-4 py-2">{m.name}</td>
                        <td className="px-4 py-2">{m.email}</td>
                        <td className="px-4 py-2">{m.subject}</td>
                        <td className="px-4 py-2 capitalize">{m.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Mobile View */}
          <div className="lg:hidden">
            {teamMembers.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground">No team members yet.</div>
            ) : (
              <div className="space-y-3">
                {teamMembers.map((m) => (
                  <div key={m.id} className="bg-card border border-border rounded-md p-4">
                    <div className="text-sm font-medium">{m.name}</div>
                    <div className="text-xs text-muted-foreground">{m.email}</div>
                    <div className="text-xs mt-1">Subject: {m.subject}</div>
                    <div className="text-xs mt-1 capitalize">Status: {m.status}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      }
      {/* Pending Invitations Tab */}
      {activeTab === 'invitations' &&
      <div className="p-6">
          {pendingInvitations?.length > 0 ? (
            <div className="space-y-4" />
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="UserPlus" size={32} className="text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">No Pending Invitations</h3>
              <p className="text-sm text-muted-foreground mb-4">
                All team members have accepted their invitations
              </p>
              <Button variant="default" iconName="UserPlus" iconPosition="left">
                Invite New Member
              </Button>
            </div>
          )}
        </div>
      }
    </div>);

};

export default TeamManagementPanel;