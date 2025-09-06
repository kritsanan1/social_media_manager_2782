import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatusIndicator = ({ adStatus, authServiceStatus, lastUpdated }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      default: return 'Clock';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'healthy': return 'Operational';
      case 'warning': return 'Degraded';
      case 'error': return 'Offline';
      default: return 'Unknown';
    }
  };

  return (
    <div className="bg-muted rounded-lg p-4 mb-6">
      <h3 className="text-sm font-medium text-foreground mb-3">System Status</h3>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon 
              name={getStatusIcon(adStatus)} 
              size={16} 
              className={getStatusColor(adStatus)} 
            />
            <span className="text-sm text-foreground">Active Directory</span>
          </div>
          <span className={`text-sm font-medium ${getStatusColor(adStatus)}`}>
            {getStatusText(adStatus)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon 
              name={getStatusIcon(authServiceStatus)} 
              size={16} 
              className={getStatusColor(authServiceStatus)} 
            />
            <span className="text-sm text-foreground">Auth Service</span>
          </div>
          <span className={`text-sm font-medium ${getStatusColor(authServiceStatus)}`}>
            {getStatusText(authServiceStatus)}
          </span>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-border">
        <span className="text-xs text-muted-foreground">
          Last updated: {lastUpdated}
        </span>
      </div>
    </div>
  );
};

export default SystemStatusIndicator;