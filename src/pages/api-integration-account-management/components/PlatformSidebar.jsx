import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PlatformSidebar = ({ platforms, selectedPlatform, onPlatformSelect, onBulkAction }) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [bulkMenuOpen, setBulkMenuOpen] = useState(false);

  const getPlatformIcon = (platform) => {
    const iconMap = {
      'twitter': 'Twitter',
      'facebook': 'Facebook',
      'linkedin': 'Linkedin',
      'instagram': 'Instagram',
      'youtube': 'Youtube',
      'tiktok': 'Music'
    };
    return iconMap?.[platform?.toLowerCase()] || 'Globe';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'bg-success';
      case 'warning': return 'bg-warning';
      case 'error': return 'bg-error';
      case 'disconnected': return 'bg-muted';
      default: return 'bg-muted';
    }
  };

  const handlePlatformToggle = (platformId) => {
    setSelectedPlatforms(prev => 
      prev?.includes(platformId) 
        ? prev?.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleBulkAction = (action) => {
    onBulkAction(action, selectedPlatforms);
    setSelectedPlatforms([]);
    setBulkMenuOpen(false);
  };

  const getQuotaPercentage = (used, total) => {
    return total > 0 ? (used / total) * 100 : 0;
  };

  return (
    <div className="bg-card border-r border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Connected Platforms</h2>
          <Button variant="outline" size="sm" iconName="Plus" iconPosition="left">
            Add Platform
          </Button>
        </div>

        {/* Bulk Actions */}
        {selectedPlatforms?.length > 0 && (
          <div className="relative">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setBulkMenuOpen(!bulkMenuOpen)}
              iconName="MoreHorizontal"
              iconPosition="right"
              fullWidth
            >
              {selectedPlatforms?.length} Selected
            </Button>

            {bulkMenuOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg elevation-2 py-2 z-10">
                <button
                  onClick={() => handleBulkAction('test')}
                  className="w-full px-3 py-2 text-sm text-left hover:bg-muted transition-micro"
                >
                  <Icon name="TestTube" size={14} className="mr-2 inline" />
                  Test Connections
                </button>
                <button
                  onClick={() => handleBulkAction('refresh')}
                  className="w-full px-3 py-2 text-sm text-left hover:bg-muted transition-micro"
                >
                  <Icon name="RefreshCw" size={14} className="mr-2 inline" />
                  Refresh Tokens
                </button>
                <button
                  onClick={() => handleBulkAction('disconnect')}
                  className="w-full px-3 py-2 text-sm text-left hover:bg-muted text-error transition-micro"
                >
                  <Icon name="Unlink" size={14} className="mr-2 inline" />
                  Disconnect
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Platform List */}
      <div className="flex-1 overflow-y-auto">
        {platforms?.map((platform) => {
          const quotaPercentage = getQuotaPercentage(platform?.quotaUsed, platform?.quotaLimit);
          const isSelected = selectedPlatform?.id === platform?.id;
          const isChecked = selectedPlatforms?.includes(platform?.id);

          return (
            <div
              key={platform?.id}
              className={`p-4 border-b border-border cursor-pointer transition-micro hover:bg-muted ${
                isSelected ? 'bg-primary/5 border-r-2 border-r-primary' : ''
              }`}
              onClick={() => onPlatformSelect(platform)}
            >
              <div className="flex items-start space-x-3">
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => {
                    e?.stopPropagation();
                    handlePlatformToggle(platform?.id);
                  }}
                  className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-primary"
                />

                {/* Platform Icon */}
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                    <Icon name={getPlatformIcon(platform?.name)} size={20} className="text-foreground" />
                  </div>
                </div>

                {/* Platform Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-medium text-foreground truncate">
                      {platform?.name}
                    </h3>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(platform?.status)}`} />
                  </div>

                  <p className="text-xs text-muted-foreground mb-2 truncate">
                    @{platform?.username}
                  </p>

                  {/* Quota Usage */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">API Usage</span>
                      <span className="text-foreground">
                        {platform?.quotaUsed?.toLocaleString()} / {platform?.quotaLimit?.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          quotaPercentage > 90 ? 'bg-error' :
                          quotaPercentage > 70 ? 'bg-warning' : 'bg-success'
                        }`}
                        style={{ width: `${Math.min(quotaPercentage, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Last Sync */}
                  <div className="flex items-center mt-2 text-xs text-muted-foreground">
                    <Icon name="Clock" size={12} className="mr-1" />
                    Last sync: {platform?.lastSync}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Footer Stats */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-foreground">
              {platforms?.filter(p => p?.status === 'connected')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Connected</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-foreground">
              {platforms?.filter(p => p?.status === 'error')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Issues</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformSidebar;