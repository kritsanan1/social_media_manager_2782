import React, { useState, useEffect } from 'react';
import SystemHealthBar from './components/SystemHealthBar';
import PlatformSidebar from './components/PlatformSidebar';
import ConfigurationPanel from './components/ConfigurationPanel';
import MonitoringPanel from './components/MonitoringPanel';

const APIIntegrationAccountManagement = () => {
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [systemHealth, setSystemHealth] = useState({
    status: 'healthy',
    lastCheck: '2 minutes ago'
  });

  // Mock platforms data
  const [platforms, setPlatforms] = useState([
    {
      id: 1,
      name: 'Twitter',
      username: 'socialflow_official',
      status: 'connected',
      quotaUsed: 3247,
      quotaLimit: 5000,
      lastSync: '2 minutes ago',
      connectedDate: 'Jan 15, 2024',
      apiKey: 'sk_live_51H7qYKGjKl2mN3oP4R5sT6uV7wX8yZ9',
      apiSecret: 'sk_secret_A1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6',
      accessToken: 'at_1234567890abcdef1234567890abcdef',
      refreshToken: 'rt_abcdef1234567890abcdef1234567890',
      webhookUrl: 'https://api.socialflow.com/webhooks/twitter',
      permissions: ['read', 'write', 'analytics'],
      autoRefresh: true,
      rateLimitBuffer: 10
    },
    {
      id: 2,
      name: 'Facebook',
      username: 'socialflow.marketing',
      status: 'warning',
      quotaUsed: 8750,
      quotaLimit: 10000,
      lastSync: '15 minutes ago',
      connectedDate: 'Dec 8, 2023',
      apiKey: 'fb_app_12345678901234567890',
      apiSecret: 'fb_secret_abcdefghijklmnopqrstuvwxyz123456',
      accessToken: 'EAABwzLixnjYBAJKLMNOPQRSTUVWXYZ123456789',
      refreshToken: 'fb_refresh_token_987654321abcdefghijklmnop',
      webhookUrl: 'https://api.socialflow.com/webhooks/facebook',
      permissions: ['read', 'write', 'manage', 'analytics'],
      autoRefresh: true,
      rateLimitBuffer: 15
    },
    {
      id: 3,
      name: 'LinkedIn',
      username: 'socialflow-corp',
      status: 'connected',
      quotaUsed: 1250,
      quotaLimit: 2500,
      lastSync: '5 minutes ago',
      connectedDate: 'Feb 3, 2024',
      apiKey: 'li_client_id_abcdef123456789',
      apiSecret: 'li_client_secret_987654321fedcba',
      accessToken: 'AQVmAQKLMNOPQRSTUVWXYZ123456789abcdef',
      refreshToken: 'AQUmAQfedcba987654321ZYXWVUTSRQPONMLK',
      webhookUrl: 'https://api.socialflow.com/webhooks/linkedin',
      permissions: ['read', 'write', 'analytics'],
      autoRefresh: true,
      rateLimitBuffer: 20
    },
    {
      id: 4,
      name: 'Instagram',
      username: 'socialflow_insta',
      status: 'error',
      quotaUsed: 0,
      quotaLimit: 5000,
      lastSync: '2 hours ago',
      connectedDate: 'Mar 12, 2024',
      apiKey: 'ig_app_id_123456789012345',
      apiSecret: 'ig_app_secret_abcdefghijklmnopqrstuvwx',
      accessToken: 'IGQVJYZABCDEFGHIJKLMNOPQRSTUVWXYZabcdef123',
      refreshToken: 'ig_refresh_fedcba987654321zyxwvutsrqp',
      webhookUrl: 'https://api.socialflow.com/webhooks/instagram',
      permissions: ['read', 'write'],
      autoRefresh: false,
      rateLimitBuffer: 25
    },
    {
      id: 5,
      name: 'YouTube',
      username: 'SocialFlow Channel',
      status: 'connected',
      quotaUsed: 450,
      quotaLimit: 1000,
      lastSync: '1 hour ago',
      connectedDate: 'Jan 28, 2024',
      apiKey: 'yt_api_key_AIzaSyABCDEFGHIJKLMNOPQRSTUVWXYZ',
      apiSecret: 'yt_client_secret_GOCSPX-abcdefghijklmnopqr',
      accessToken: 'ya29.a0AfH6SMBCDEFGHIJKLMNOPQRSTUVWXYZabc',
      refreshToken: '1//04567890abcdefghijklmnopqrstuvwxyz',
      webhookUrl: 'https://api.socialflow.com/webhooks/youtube',
      permissions: ['read', 'write', 'manage'],
      autoRefresh: true,
      rateLimitBuffer: 30
    }
  ]);

  const activeConnections = platforms?.filter(p => p?.status === 'connected')?.length;
  const totalQuota = platforms?.reduce((sum, p) => sum + p?.quotaLimit, 0);
  const usedQuota = platforms?.reduce((sum, p) => sum + p?.quotaUsed, 0);

  useEffect(() => {
    // Set first platform as selected by default
    if (platforms?.length > 0 && !selectedPlatform) {
      setSelectedPlatform(platforms?.[0]);
    }
  }, [platforms, selectedPlatform]);

  useEffect(() => {
    // Simulate system health monitoring
    const interval = setInterval(() => {
      const healthStatuses = ['healthy', 'warning', 'critical'];
      const randomStatus = healthStatuses?.[Math.floor(Math.random() * healthStatuses?.length)];
      setSystemHealth({
        status: randomStatus,
        lastCheck: 'Just now'
      });
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handlePlatformSelect = (platform) => {
    setSelectedPlatform(platform);
  };

  const handleBulkAction = (action, platformIds) => {
    console.log(`Performing ${action} on platforms:`, platformIds);
    
    switch (action) {
      case 'test':
        // Simulate testing connections
        setPlatforms(prev => prev?.map(platform => 
          platformIds?.includes(platform?.id) 
            ? { ...platform, lastSync: 'Testing...' }
            : platform
        ));
        
        setTimeout(() => {
          setPlatforms(prev => prev?.map(platform => 
            platformIds?.includes(platform?.id) 
              ? { ...platform, lastSync: 'Just now', status: 'connected' }
              : platform
          ));
        }, 2000);
        break;
        
      case 'refresh':
        // Simulate refreshing tokens
        setPlatforms(prev => prev?.map(platform => 
          platformIds?.includes(platform?.id) 
            ? { ...platform, lastSync: 'Refreshing...' }
            : platform
        ));
        
        setTimeout(() => {
          setPlatforms(prev => prev?.map(platform => 
            platformIds?.includes(platform?.id) 
              ? { ...platform, lastSync: 'Just now' }
              : platform
          ));
        }, 1500);
        break;
        
      case 'disconnect':
        if (window.confirm(`Are you sure you want to disconnect ${platformIds?.length} platform(s)?`)) {
          setPlatforms(prev => prev?.map(platform => 
            platformIds?.includes(platform?.id) 
              ? { ...platform, status: 'disconnected', quotaUsed: 0 }
              : platform
          ));
        }
        break;
        
      default:
        console.log('Unknown bulk action:', action);
    }
  };

  const handleSaveConfiguration = (platformId, formData) => {
    setPlatforms(prev => prev?.map(platform => 
      platform?.id === platformId 
        ? { ...platform, ...formData, lastSync: 'Just now' }
        : platform
    ));
    
    // Update selected platform if it's the one being edited
    if (selectedPlatform && selectedPlatform?.id === platformId) {
      setSelectedPlatform(prev => ({ ...prev, ...formData, lastSync: 'Just now' }));
    }
    
    console.log('Configuration saved for platform:', platformId, formData);
  };

  const handleTestConnection = (platformId) => {
    console.log('Testing connection for platform:', platformId);
    // Test connection logic would go here
  };

  const handleDisconnectPlatform = (platformId) => {
    if (window.confirm('Are you sure you want to disconnect this platform? This action cannot be undone.')) {
      setPlatforms(prev => prev?.map(platform => 
        platform?.id === platformId 
          ? { ...platform, status: 'disconnected', quotaUsed: 0 }
          : platform
      ));
      
      // Clear selection if disconnected platform was selected
      if (selectedPlatform && selectedPlatform?.id === platformId) {
        setSelectedPlatform(null);
      }
      
      console.log('Platform disconnected:', platformId);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* System Health Bar - 10% */}
      <div className="h-[10vh]">
        <SystemHealthBar
          systemHealth={systemHealth}
          activeConnections={activeConnections}
          totalQuota={totalQuota}
          usedQuota={usedQuota}
        />
      </div>

      {/* Main Content Area - 90% */}
      <div className="h-[90vh] flex">
        {/* Platform Sidebar - 25% */}
        <div className="w-1/4 min-w-[300px]">
          <PlatformSidebar
            platforms={platforms}
            selectedPlatform={selectedPlatform}
            onPlatformSelect={handlePlatformSelect}
            onBulkAction={handleBulkAction}
          />
        </div>

        {/* Configuration Panel - 50% */}
        <div className="flex-1">
          <ConfigurationPanel
            selectedPlatform={selectedPlatform}
            onSave={handleSaveConfiguration}
            onTest={handleTestConnection}
            onDisconnect={handleDisconnectPlatform}
          />
        </div>

        {/* Monitoring Panel - 25% */}
        <div className="w-1/4 min-w-[300px]">
          <MonitoringPanel
            selectedPlatform={selectedPlatform}
            realTimeMetrics={{
              platforms,
              systemHealth
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default APIIntegrationAccountManagement;