import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const ConfigurationPanel = ({ selectedPlatform, onSave, onTest, onDisconnect }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [formData, setFormData] = useState({
    apiKey: selectedPlatform?.apiKey || '',
    apiSecret: selectedPlatform?.apiSecret || '',
    accessToken: selectedPlatform?.accessToken || '',
    refreshToken: selectedPlatform?.refreshToken || '',
    webhookUrl: selectedPlatform?.webhookUrl || '',
    permissions: selectedPlatform?.permissions || [],
    autoRefresh: selectedPlatform?.autoRefresh || true,
    rateLimitBuffer: selectedPlatform?.rateLimitBuffer || 10
  });

  const [testResults, setTestResults] = useState(null);
  const [isTestingConnection, setIsTestingConnection] = useState(false);

  if (!selectedPlatform) {
    return (
      <div className="h-full flex items-center justify-center bg-muted/30">
        <div className="text-center">
          <Icon name="Settings" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Platform Selected</h3>
          <p className="text-sm text-muted-foreground">
            Select a platform from the sidebar to view and manage its configuration
          </p>
        </div>
      </div>
    );
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePermissionToggle = (permission) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev?.permissions?.includes(permission)
        ? prev?.permissions?.filter(p => p !== permission)
        : [...prev?.permissions, permission]
    }));
  };

  const handleSave = () => {
    onSave(selectedPlatform?.id, formData);
    setIsEditing(false);
  };

  const handleTestConnection = async () => {
    setIsTestingConnection(true);
    try {
      // Simulate API test
      await new Promise(resolve => setTimeout(resolve, 2000));
      const success = Math.random() > 0.3;
      setTestResults({
        success,
        message: success ? 'Connection successful!' : 'Authentication failed. Please check your credentials.',
        timestamp: new Date()?.toLocaleString(),
        details: success ? {
          latency: `${Math.floor(Math.random() * 200 + 50)}ms`,
          rateLimit: `${Math.floor(Math.random() * 1000 + 4000)} remaining`,
          permissions: ['read', 'write', 'manage']
        } : null
      });
    } catch (error) {
      setTestResults({
        success: false,
        message: 'Connection test failed',
        timestamp: new Date()?.toLocaleString()
      });
    } finally {
      setIsTestingConnection(false);
    }
  };

  const availablePermissions = [
    { id: 'read', label: 'Read Posts', description: 'View posts and profile information' },
    { id: 'write', label: 'Create Posts', description: 'Create and publish new posts' },
    { id: 'manage', label: 'Manage Account', description: 'Modify account settings and preferences' },
    { id: 'analytics', label: 'View Analytics', description: 'Access performance metrics and insights' },
    { id: 'moderate', label: 'Moderate Content', description: 'Delete posts and manage comments' }
  ];

  const maskApiKey = (key) => {
    if (!key) return '';
    return showApiKey ? key : `${key?.substring(0, 8)}${'*'?.repeat(key?.length - 12)}${key?.substring(key?.length - 4)}`;
  };

  return (
    <div className="h-full bg-card overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
              <Icon name="Settings" size={24} className="text-foreground" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {selectedPlatform?.name} Configuration
              </h2>
              <p className="text-sm text-muted-foreground">
                @{selectedPlatform?.username} • Connected {selectedPlatform?.connectedDate}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleTestConnection}
              loading={isTestingConnection}
              iconName="TestTube"
              iconPosition="left"
            >
              Test Connection
            </Button>
            {isEditing ? (
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button variant="default" size="sm" onClick={handleSave}>
                  Save Changes
                </Button>
              </div>
            ) : (
              <Button
                variant="default"
                size="sm"
                onClick={() => setIsEditing(true)}
                iconName="Edit"
                iconPosition="left"
              >
                Edit
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="p-6 space-y-8">
        {/* Connection Test Results */}
        {testResults && (
          <div className={`p-4 rounded-lg border ${
            testResults?.success 
              ? 'bg-success/10 border-success text-success' :'bg-error/10 border-error text-error'
          }`}>
            <div className="flex items-start space-x-3">
              <Icon 
                name={testResults?.success ? 'CheckCircle' : 'XCircle'} 
                size={20} 
                className="mt-0.5" 
              />
              <div className="flex-1">
                <p className="font-medium">{testResults?.message}</p>
                <p className="text-sm opacity-80 mt-1">Tested at {testResults?.timestamp}</p>
                {testResults?.details && (
                  <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="opacity-80">Latency:</span>
                      <span className="ml-2 font-medium">{testResults?.details?.latency}</span>
                    </div>
                    <div>
                      <span className="opacity-80">Rate Limit:</span>
                      <span className="ml-2 font-medium">{testResults?.details?.rateLimit}</span>
                    </div>
                    <div>
                      <span className="opacity-80">Permissions:</span>
                      <span className="ml-2 font-medium">{testResults?.details?.permissions?.length}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* API Credentials */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-foreground">API Credentials</h3>
            <button
              onClick={() => setShowApiKey(!showApiKey)}
              className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-micro"
            >
              <Icon name={showApiKey ? 'EyeOff' : 'Eye'} size={16} className="mr-2" />
              {showApiKey ? 'Hide' : 'Show'} Keys
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="API Key"
              type="password"
              value={maskApiKey(formData?.apiKey)}
              onChange={(e) => handleInputChange('apiKey', e?.target?.value)}
              disabled={!isEditing}
              description="Your platform API key"
            />

            <Input
              label="API Secret"
              type="password"
              value={maskApiKey(formData?.apiSecret)}
              onChange={(e) => handleInputChange('apiSecret', e?.target?.value)}
              disabled={!isEditing}
              description="Your platform API secret"
            />

            <Input
              label="Access Token"
              type="password"
              value={maskApiKey(formData?.accessToken)}
              onChange={(e) => handleInputChange('accessToken', e?.target?.value)}
              disabled={!isEditing}
              description="OAuth access token"
            />

            <Input
              label="Refresh Token"
              type="password"
              value={maskApiKey(formData?.refreshToken)}
              onChange={(e) => handleInputChange('refreshToken', e?.target?.value)}
              disabled={!isEditing}
              description="OAuth refresh token"
            />
          </div>

          <Input
            label="Webhook URL"
            type="url"
            value={formData?.webhookUrl}
            onChange={(e) => handleInputChange('webhookUrl', e?.target?.value)}
            disabled={!isEditing}
            description="URL for receiving platform webhooks"
            placeholder="https://your-domain.com/webhooks/platform"
          />
        </div>

        {/* Permissions */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">Permissions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availablePermissions?.map((permission) => (
              <div key={permission?.id} className="p-4 border border-border rounded-lg">
                <Checkbox
                  label={permission?.label}
                  description={permission?.description}
                  checked={formData?.permissions?.includes(permission?.id)}
                  onChange={() => handlePermissionToggle(permission?.id)}
                  disabled={!isEditing}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">Advanced Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Checkbox
                label="Auto-refresh tokens"
                description="Automatically refresh expired tokens"
                checked={formData?.autoRefresh}
                onChange={(e) => handleInputChange('autoRefresh', e?.target?.checked)}
                disabled={!isEditing}
              />
            </div>

            <Input
              label="Rate Limit Buffer (%)"
              type="number"
              value={formData?.rateLimitBuffer}
              onChange={(e) => handleInputChange('rateLimitBuffer', parseInt(e?.target?.value))}
              disabled={!isEditing}
              description="Safety buffer for rate limiting"
              min="0"
              max="50"
            />
          </div>
        </div>

        {/* Danger Zone */}
        <div className="border border-error/20 rounded-lg p-6 bg-error/5">
          <h3 className="text-lg font-medium text-error mb-4">Danger Zone</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground font-medium">Disconnect Platform</p>
              <p className="text-sm text-muted-foreground">
                This will remove all API credentials and stop all scheduled posts
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDisconnect(selectedPlatform?.id)}
              iconName="Unlink"
              iconPosition="left"
            >
              Disconnect
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigurationPanel;