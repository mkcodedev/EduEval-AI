import React, { useState } from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Select from 'components/ui/Select';

const BillingControlsPanel = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('30');

  // No demo data; start with empty data until wired to DB
  const billingData = [];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'paid', label: 'Paid' },
    { value: 'pending', label: 'Pending' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'trial', label: 'Trial' }
  ];

  const dateRangeOptions = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 90 days' },
    { value: '365', label: 'Last year' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      paid: { color: 'bg-success/10 text-success', label: 'Paid', icon: 'CheckCircle' },
      pending: { color: 'bg-warning/10 text-warning', label: 'Pending', icon: 'Clock' },
      overdue: { color: 'bg-error/10 text-error', label: 'Overdue', icon: 'AlertCircle' },
      trial: { color: 'bg-muted/10 text-muted-foreground', label: 'Trial', icon: 'Gift' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.paid;
    return (
      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span>{config?.label}</span>
      </div>
    );
  };

  const getPlanBadge = (plan) => {
    const planConfig = {
      'Enterprise': { color: 'bg-primary/10 text-primary', icon: 'Crown' },
      'Premium': { color: 'bg-accent/10 text-accent', icon: 'Star' },
      'Basic': { color: 'bg-secondary/10 text-secondary', icon: 'Circle' },
      'Trial': { color: 'bg-muted/10 text-muted-foreground', icon: 'Clock' }
    };
    
    const config = planConfig?.[plan] || planConfig?.Basic;
    return (
      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span>{plan}</span>
      </div>
    );
  };

  const filteredBilling = billingData?.filter(billing => {
    const matchesSearch = billing?.organization?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesStatus = statusFilter === 'all' || billing?.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalMRR = billingData?.reduce((sum, billing) => sum + (billing?.mrr || 0), 0);
  const paidCount = billingData?.filter(b => b?.status === 'paid')?.length;
  const overdueCount = billingData?.filter(b => b?.status === 'overdue')?.length;
  const growthRate = billingData?.length ? '8.5%' : '0%';

  const handleExportData = () => {
    console.log('Exporting billing data...');
  };

  const handleSendReminder = (orgId) => {
    console.log(`Sending payment reminder to organization ${orgId}`);
  };

  return (
    <div className="space-y-6">
      {/* Revenue Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="DollarSign" size={20} className="text-success" />
            <span className="text-sm font-medium text-muted-foreground">Monthly Revenue</span>
          </div>
          <p className="text-2xl font-bold text-foreground">${totalMRR?.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">{growthRate} from last month</p>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="CheckCircle" size={20} className="text-success" />
            <span className="text-sm font-medium text-muted-foreground">Paid Invoices</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{paidCount}</p>
          <p className="text-xs text-muted-foreground">This month</p>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertCircle" size={20} className="text-error" />
            <span className="text-sm font-medium text-muted-foreground">Overdue</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{overdueCount}</p>
          <p className="text-xs text-error">Requires attention</p>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={20} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Growth Rate</span>
          </div>
          <p className="text-2xl font-bold text-foreground">8.5%</p>
          <p className="text-xs text-success">Month over month</p>
        </div>
      </div>
      {/* Controls and Filters */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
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
          <div className="w-full sm:w-48">
            <Select
              options={dateRangeOptions}
              value={dateRange}
              onChange={setDateRange}
              placeholder="Date range"
            />
          </div>
        </div>
        
        <Button
          variant="outline"
          onClick={handleExportData}
          iconName="Download"
          iconPosition="left"
        >
          Export Data
        </Button>
      </div>
      {/* Billing Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Organization</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Plan</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Amount</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Due Date</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Payment Method</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBilling?.map((billing) => (
                <tr key={billing?.id} className="border-b border-border hover:bg-muted/30 transition-smooth">
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-foreground">{billing?.organization}</p>
                      <p className="text-sm text-muted-foreground">Last payment: {billing?.lastPayment}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    {getPlanBadge(billing?.plan)}
                  </td>
                  <td className="p-4">
                    <span className="font-medium text-foreground">{billing?.amount}</span>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(billing?.status)}
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-foreground">{billing?.dueDate}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-foreground">{billing?.paymentMethod}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" iconName="Eye">
                        View
                      </Button>
                      {billing?.status === 'overdue' && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleSendReminder(billing?.id)}
                          iconName="Mail"
                        >
                          Remind
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Mobile Cards for smaller screens */}
      <div className="lg:hidden space-y-4">
        {filteredBilling?.map((billing) => (
          <div key={billing?.id} className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-medium text-foreground">{billing?.organization}</h3>
                <p className="text-sm text-muted-foreground">Last payment: {billing?.lastPayment}</p>
              </div>
              {getStatusBadge(billing?.status)}
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Plan:</span>
                {getPlanBadge(billing?.plan)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Amount:</span>
                <span className="text-sm font-medium text-foreground">{billing?.amount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Due Date:</span>
                <span className="text-sm font-medium text-foreground">{billing?.dueDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Payment Method:</span>
                <span className="text-sm font-medium text-foreground">{billing?.paymentMethod}</span>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" fullWidth iconName="Eye">
                View Details
              </Button>
              {billing?.status === 'overdue' && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  fullWidth
                  onClick={() => handleSendReminder(billing?.id)}
                  iconName="Mail"
                >
                  Send Reminder
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
      {filteredBilling?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="CreditCard" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No billing records found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
};

export default BillingControlsPanel;