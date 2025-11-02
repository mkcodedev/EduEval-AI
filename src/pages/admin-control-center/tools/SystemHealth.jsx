import React from 'react';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';

const Item = ({icon,name,status,desc}) => (
  <div className="bg-card rounded-lg border border-border p-4 flex items-start gap-3">
    <Icon name={icon} size={20} className={status==='ok' ? 'text-success' : status==='warn' ? 'text-warning' : 'text-error'} />
    <div>
      <div className="text-sm font-medium text-foreground">{name}</div>
      <div className="text-xs text-muted-foreground">{desc}</div>
    </div>
  </div>
);

const SystemHealth = () => {
  const { user } = useAuth();
  const checks = [
    { icon:'Server', name:'API', status:'ok', desc:'All endpoints responsive' },
    { icon:'Database', name:'Database', status:'ok', desc:'Connections stable' },
    { icon:'Cloud', name:'Storage', status:'ok', desc:'No issues detected' },
    { icon:'Mail', name:'Email', status:'ok', desc:'Outbound emails operational' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <ContextSwitcher isAuthenticated={!!user} userRole="admin" />
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-foreground mb-6">System Health</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {checks.map((c,i)=> <Item key={i} {...c} />)}
        </div>
        <p className="text-xs text-muted-foreground mt-6">Last updated: {new Date().toLocaleString()}</p>
      </div>
    </div>
  );
};

export default SystemHealth;
