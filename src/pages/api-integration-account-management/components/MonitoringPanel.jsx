import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MonitoringPanel = ({ selectedPlatform, realTimeMetrics }) => {
  const [timeRange, setTimeRange] = useState('24h');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30);

  const timeRanges = [
    { value: '1h', label: '1 Hour' },
    { value: '6h', label: '6 Hours' },
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' }
  ];

  // Mock real-time metrics data
  const [metrics, setMetrics] = useState({
    apiCalls: {
      current: 1247,
      limit: 5000,
      resetTime: '2025-01-06T18:00:00Z',
      trend: '+12%'
    },
    responseTime: {
      average: 145,
      p95: 280,
      p99: 450,
      trend: '-5%'
    },
    errorRate: {
      current: 2.1,
      threshold: 5.0,
      trend: '+0.3%'
    },
    uptime: {
      current: 99.8,
      target: 99.9,
      trend: '-0.1%'
    }
  });

  const [recentErrors, setRecentErrors] = useState([
    {
      id: 1,
      timestamp: '2025-01-06T15:45:23Z',
      type: 'Rate Limit',
      message: 'API rate limit exceeded for Twitter API',
      severity: 'warning',
      resolved: false
    },
    {
      id: 2,
      timestamp: '2025-01-06T15:30:12Z',
      type: 'Authentication',
      message: 'Token refresh failed for LinkedIn account',
      severity: 'error',
      resolved: true
    },
    {
      id: 3,
      timestamp: '2025-01-06T15:15:45Z',
      type: 'Network',
      message: 'Timeout connecting to Facebook Graph API',
      severity: 'warning',
      resolved: true
    }
  ]);

  const [webhookStatus, setWebhookStatus] = useState([
    {
      id: 1,
      platform: 'Twitter',
      url: 'https://api.socialflow.com/webhooks/twitter',
      status: 'active',
      lastReceived: '2025-01-06T15:50:00Z',
      totalReceived: 1247
    },
    {
      id: 2,
      platform: 'Facebook',
      url: 'https://api.socialflow.com/webhooks/facebook',
      status: 'inactive',
      lastReceived: '2025-01-06T14:30:00Z',
      totalReceived: 892
    }
  ]);

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        // Simulate real-time updates
        setMetrics(prev => ({
          ...prev,
          apiCalls: {
            ...prev?.apiCalls,
            current: prev?.apiCalls?.current + Math.floor(Math.random() * 10)
          },
          responseTime: {
            ...prev?.responseTime,
            average: Math.max(100, prev?.responseTime?.average + (Math.random() - 0.5) * 20)
          }
        }));
      }, refreshInterval * 1000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval]);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'error': return 'text-error bg-error/10';
      case 'warning': return 'text-warning bg-warning/10';
      case 'info': return 'text-primary bg-primary/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success bg-success';
      case 'inactive': return 'text-error bg-error';
      case 'pending': return 'text-warning bg-warning';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="h-full bg-card border-l border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Real-time Monitoring</h2>
          <div className="flex items-center space-x-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e?.target?.value)}
              className="text-sm border border-border rounded px-2 py-1 bg-background"
            >
              {timeRanges?.map(range => (
                <option key={range?.value} value={range?.value}>
                  {range?.label}
                </option>
              ))}
            </select>
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              onClick={() => window.location?.reload()}
            />
          </div>
        </div>

        {/* Auto-refresh Controls */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="autoRefresh"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e?.target?.checked)}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
            />
            <label htmlFor="autoRefresh" className="text-muted-foreground">
              Auto-refresh every
            </label>
            <select
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(parseInt(e?.target?.value))}
              disabled={!autoRefresh}
              className="text-sm border border-border rounded px-2 py-1 bg-background disabled:opacity-50"
            >
              <option value={10}>10s</option>
              <option value={30}>30s</option>
              <option value={60}>1m</option>
              <option value={300}>5m</option>
            </select>
          </div>
          <div className="flex items-center text-xs text-muted-foreground">
            <div className="w-2 h-2 bg-success rounded-full mr-2 animate-pulse" />
            Live
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Key Metrics */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Key Metrics</h3>
          <div className="grid grid-cols-1 gap-4">
            {/* API Usage */}
            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={16} className="text-accent" />
                  <span className="text-sm font-medium text-foreground">API Usage</span>
                </div>
                <span className="text-xs text-success">{metrics?.apiCalls?.trend}</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Current</span>
                  <span className="font-medium text-foreground">
                    {metrics?.apiCalls?.current?.toLocaleString()} / {metrics?.apiCalls?.limit?.toLocaleString()}
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-300"
                    style={{ width: `${(metrics?.apiCalls?.current / metrics?.apiCalls?.limit) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground">
                  Resets in {formatTimeAgo(metrics?.apiCalls?.resetTime)}
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-foreground">Response Time</span>
                </div>
                <span className="text-xs text-success">{metrics?.responseTime?.trend}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="text-center">
                  <div className="font-medium text-foreground">{metrics?.responseTime?.average}ms</div>
                  <div className="text-muted-foreground">Avg</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-foreground">{metrics?.responseTime?.p95}ms</div>
                  <div className="text-muted-foreground">P95</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-foreground">{metrics?.responseTime?.p99}ms</div>
                  <div className="text-muted-foreground">P99</div>
                </div>
              </div>
            </div>

            {/* Error Rate */}
            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-foreground">Error Rate</span>
                </div>
                <span className="text-xs text-warning">{metrics?.errorRate?.trend}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Current</span>
                <span className="font-medium text-foreground">{metrics?.errorRate?.current}%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-2">
                <div
                  className={`h-full transition-all duration-300 ${
                    metrics?.errorRate?.current > metrics?.errorRate?.threshold ? 'bg-error' : 'bg-warning'
                  }`}
                  style={{ width: `${(metrics?.errorRate?.current / 10) * 100}%` }}
                />
              </div>
            </div>

            {/* Uptime */}
            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name="Activity" size={16} className="text-success" />
                  <span className="text-sm font-medium text-foreground">Uptime</span>
                </div>
                <span className="text-xs text-error">{metrics?.uptime?.trend}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Current</span>
                <span className="font-medium text-foreground">{metrics?.uptime?.current}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Errors */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">Recent Errors</h3>
            <Button variant="ghost" size="sm" iconName="ExternalLink">
              View All
            </Button>
          </div>
          <div className="space-y-2">
            {recentErrors?.map((error) => (
              <div key={error?.id} className="p-3 border border-border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(error?.severity)}`}>
                      {error?.type}
                    </span>
                    {error?.resolved && (
                      <Icon name="CheckCircle" size={14} className="text-success" />
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatTimeAgo(error?.timestamp)}
                  </span>
                </div>
                <p className="text-sm text-foreground">{error?.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Webhook Status */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Webhook Status</h3>
          <div className="space-y-2">
            {webhookStatus?.map((webhook) => (
              <div key={webhook?.id} className="p-3 border border-border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-foreground">{webhook?.platform}</span>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(webhook?.status)}`} />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {webhook?.totalReceived?.toLocaleString()} received
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Last: {formatTimeAgo(webhook?.lastReceived)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonitoringPanel;