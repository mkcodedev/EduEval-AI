import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import Select from 'components/ui/Select';

const SystemAnalyticsCharts = () => {
  const [timeRange, setTimeRange] = useState('30');
  const [chartType, setChartType] = useState('evaluations');

  // Initial empty analytics; will populate once data flows in
  const evaluationData = [];

  const userGrowthData = [];

  const errorPatternData = [];

  const performanceData = [];

  const EmptyCard = ({ title, children }) => (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        {children}
      </div>
      <div className="py-16 text-center">
        <Icon name="Activity" size={32} className="text-muted-foreground mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">No analytics yet. Data will appear here after your first activity.</p>
      </div>
    </div>
  );

  const timeRangeOptions = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 90 days' },
    { value: '365', label: 'Last year' }
  ];

  const chartTypeOptions = [
    { value: 'evaluations', label: 'Evaluation Trends' },
    { value: 'users', label: 'User Growth' },
    { value: 'errors', label: 'Error Patterns' },
    { value: 'performance', label: 'System Performance' }
  ];

  const renderChart = () => {
    switch (chartType) {
      case 'evaluations':
        if (!evaluationData.length) return <EmptyCard title="Evaluation Success Rate" />;
        return (
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Evaluation Success Rate</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Successful</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-error rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Failed</span>
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={evaluationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" stroke="#64748B" />
                  <YAxis stroke="#64748B" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--color-card)', 
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }} 
                  />
                  <Bar dataKey="successful" fill="#059669" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="failed" fill="#DC2626" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      case 'users':
        if (!userGrowthData.length) return <EmptyCard title="User Growth Trends" />;
        return (
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">User Growth Trends</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Admins</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Teachers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Students</span>
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" stroke="#64748B" />
                  <YAxis stroke="#64748B" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--color-card)', 
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area type="monotone" dataKey="students" stackId="1" stroke="#64748B" fill="#64748B" />
                  <Area type="monotone" dataKey="teachers" stackId="1" stroke="#10B981" fill="#10B981" />
                  <Area type="monotone" dataKey="admins" stackId="1" stroke="#2563EB" fill="#2563EB" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      case 'errors':
        if (!errorPatternData.length) return <EmptyCard title="Error Pattern Distribution" />;
        return (
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Error Pattern Distribution</h3>
              <span className="text-sm text-muted-foreground">Last 30 days</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={errorPatternData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                    >
                      {errorPatternData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry?.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                {errorPatternData?.map((error, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: error?.color }}
                      ></div>
                      <span className="text-sm font-medium text-foreground">{error?.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-foreground">{error?.value}%</span>
                      <p className="text-xs text-muted-foreground">of total errors</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'performance':
        if (!performanceData.length) return <EmptyCard title="System Performance Metrics" />;
        return (
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">System Performance Metrics</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Response Time (ms)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Throughput (%)</span>
                </div>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="time" stroke="#64748B" />
                  <YAxis stroke="#64748B" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--color-card)', 
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="responseTime" 
                    stroke="#2563EB" 
                    strokeWidth={3}
                    dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="throughput" 
                    stroke="#10B981" 
                    strokeWidth={3}
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const handleExportChart = () => {
    console.log(`Exporting ${chartType} chart data...`);
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="w-full sm:w-64">
            <Select
              options={chartTypeOptions}
              value={chartType}
              onChange={setChartType}
              placeholder="Select chart type"
            />
          </div>
          <div className="w-full sm:w-48">
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
              placeholder="Time range"
            />
          </div>
        </div>
        
        <Button
          variant="outline"
          onClick={handleExportChart}
          iconName="Download"
          iconPosition="left"
        >
          Export Chart
        </Button>
      </div>

      {/* Chart Display */}
      {renderChart()}

      {/* Key Metrics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Activity" size={20} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Avg Response Time</span>
          </div>
          <p className="text-2xl font-bold text-foreground">—</p>
          <p className="text-xs text-muted-foreground">No data yet</p>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Zap" size={20} className="text-accent" />
            <span className="text-sm font-medium text-muted-foreground">Success Rate</span>
          </div>
          <p className="text-2xl font-bold text-foreground">—</p>
          <p className="text-xs text-muted-foreground">No data yet</p>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={20} className="text-secondary" />
            <span className="text-sm font-medium text-muted-foreground">Active Users</span>
          </div>
          <p className="text-2xl font-bold text-foreground">0</p>
          <p className="text-xs text-muted-foreground">No users yet</p>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="FileText" size={20} className="text-warning" />
            <span className="text-sm font-medium text-muted-foreground">Daily Evaluations</span>
          </div>
          <p className="text-2xl font-bold text-foreground">0</p>
          <p className="text-xs text-muted-foreground">No evaluations yet</p>
        </div>
      </div>
    </div>
  );
};

export default SystemAnalyticsCharts;