import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemHealthBar = ({ systemHealth, activeConnections, totalQuota, usedQuota }) => {
  const getHealthColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-success bg-success/10';
      case 'warning': return 'text-warning bg-warning/10';
      case 'critical': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getHealthIcon = (status) => {
    switch (status) {
      case 'healthy': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'critical': return 'XCircle';
      default: return 'Circle';
    }
  };

  const quotaPercentage = (usedQuota / totalQuota) * 100;

  return (
    <div className="bg-card border-b border-border p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          {/* System Health */}
          <div className="flex items-center space-x-3">
            <div className={`flex items-center px-3 py-1.5 rounded-full ${getHealthColor(systemHealth?.status)}`}>
              <Icon name={getHealthIcon(systemHealth?.status)} size={16} className="mr-2" />
              <span className="text-sm font-medium capitalize">{systemHealth?.status}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              Last check: {systemHealth?.lastCheck}
            </span>
          </div>

          {/* Active Connections */}
          <div className="flex items-center space-x-2">
            <Icon name="Link" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">{activeConnections}</span>
            <span className="text-sm text-muted-foreground">Active Connections</span>
          </div>

          {/* API Quota Usage */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Icon name="Zap" size={16} className="text-accent" />
              <span className="text-sm font-medium text-foreground">
                {usedQuota?.toLocaleString()} / {totalQuota?.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground">API Calls</span>
            </div>
            <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${
                  quotaPercentage > 90 ? 'bg-error' : 
                  quotaPercentage > 70 ? 'bg-warning' : 'bg-success'
                }`}
                style={{ width: `${Math.min(quotaPercentage, 100)}%` }}
              />
            </div>
            <span className="text-sm text-muted-foreground">{quotaPercentage?.toFixed(1)}%</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center space-x-2">
          <button className="flex items-center px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-micro">
            <Icon name="RefreshCw" size={14} className="mr-2" />
            Refresh All
          </button>
          <button className="flex items-center px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-micro">
            <Icon name="Settings" size={14} className="mr-2" />
            Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemHealthBar;