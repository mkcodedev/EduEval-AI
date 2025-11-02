import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const RealTimeStatusUpdates = () => {
  const [updates] = useState([]); // start with no demo data
  const [isConnected] = useState(false);

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getUpdateTypeLabel = (type) => {
    const typeLabels = {
      evaluation_completed: 'Evaluation Complete',
      ai_processing: 'AI Processing',
      teacher_assigned: 'Teacher Assigned',
      upload_completed: 'Upload Complete',
      evaluation_progress: 'Progress Update',
      error: 'Error'
    };
    return typeLabels?.[type] || 'Update';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'border-l-error',
      normal: 'border-l-border'
    };
    return colors?.[priority] || 'border-l-border';
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Live Activity Feed</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time updates from your evaluation system
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success' : 'bg-error'}`} />
            <span className="text-sm text-muted-foreground">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {updates?.length > 0 ? (
          <div className="divide-y divide-border">
            {updates?.map((update) => (
              <div key={update?.id} className={`p-4 border-l-4 ${getPriorityColor(update?.priority)} hover:bg-muted/30 transition-colors`}>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    <Icon name={update?.icon} size={16} className={update?.iconColor} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-primary">
                        {getUpdateTypeLabel(update?.type)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {formatTimestamp(update?.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-foreground mt-1">{update?.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Activity" size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No Recent Activity</h3>
            <p className="text-sm text-muted-foreground">
              Activity updates will appear here as they happen
            </p>
          </div>
        )}
      </div>
      {/* Connection Status Footer */}
      <div className="p-4 border-t border-border bg-muted/20">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Live updates disabled</span>
          <div className="flex items-center space-x-4" />
        </div>
      </div>
    </div>
  );
};

export default RealTimeStatusUpdates;