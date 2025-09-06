import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SessionManagement = ({ activeSessions, onLogoutSession, onLogoutAll }) => {
  const formatLastActivity = (timestamp) => {
    const now = new Date();
    const activity = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activity) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getDeviceIcon = (deviceType) => {
    switch (deviceType) {
      case 'desktop': return 'Monitor';
      case 'mobile': return 'Smartphone';
      case 'tablet': return 'Tablet';
      default: return 'Globe';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Active Sessions</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={onLogoutAll}
          iconName="LogOut"
          iconPosition="left"
        >
          Logout All
        </Button>
      </div>
      <div className="space-y-3">
        {activeSessions?.map((session) => (
          <div
            key={session?.id}
            className="flex items-center justify-between p-3 bg-muted rounded-lg"
          >
            <div className="flex items-center space-x-3">
              <Icon 
                name={getDeviceIcon(session?.deviceType)} 
                size={20} 
                className="text-muted-foreground" 
              />
              <div>
                <div className="text-sm font-medium text-foreground">
                  {session?.deviceName}
                </div>
                <div className="text-xs text-muted-foreground">
                  {session?.location} • {formatLastActivity(session?.lastActivity)}
                </div>
                <div className="text-xs text-muted-foreground">
                  IP: {session?.ipAddress}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {session?.isCurrent && (
                <span className="px-2 py-1 text-xs bg-success text-success-foreground rounded-full">
                  Current
                </span>
              )}
              {!session?.isCurrent && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onLogoutSession(session?.id)}
                  iconName="LogOut"
                  iconSize={14}
                >
                  Logout
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
          <div>
            <div className="text-sm font-medium text-foreground">Security Notice</div>
            <div className="text-xs text-muted-foreground mt-1">
              Sessions automatically expire after 8 hours of inactivity. Maximum 3 concurrent sessions allowed.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionManagement;