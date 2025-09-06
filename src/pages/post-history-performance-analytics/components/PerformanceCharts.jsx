import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PerformanceCharts = ({ data, timeRange }) => {
  const [activeChart, setActiveChart] = useState('engagement');

  const engagementData = [
    { date: '2024-08-01', engagement: 1250, reach: 15000, clicks: 320 },
    { date: '2024-08-02', engagement: 980, reach: 12000, clicks: 280 },
    { date: '2024-08-03', engagement: 1450, reach: 18000, clicks: 410 },
    { date: '2024-08-04', engagement: 1100, reach: 14000, clicks: 350 },
    { date: '2024-08-05', engagement: 1680, reach: 21000, clicks: 520 },
    { date: '2024-08-06', engagement: 890, reach: 11000, clicks: 240 },
    { date: '2024-08-07', engagement: 1320, reach: 16500, clicks: 380 }
  ];

  const platformData = [
    { name: 'Twitter', value: 35, color: '#1DA1F2' },
    { name: 'Facebook', value: 28, color: '#4267B2' },
    { name: 'LinkedIn', value: 22, color: '#0077B5' },
    { name: 'Instagram', value: 15, color: '#E4405F' }
  ];

  const performanceMetrics = [
    {
      title: 'Total Engagement',
      value: '8.7K',
      change: '+12.5%',
      trend: 'up',
      icon: 'Heart'
    },
    {
      title: 'Total Reach',
      value: '107.5K',
      change: '+8.3%',
      trend: 'up',
      icon: 'Eye'
    },
    {
      title: 'Click-through Rate',
      value: '3.2%',
      change: '-2.1%',
      trend: 'down',
      icon: 'MousePointer'
    },
    {
      title: 'Avg. Engagement Rate',
      value: '8.1%',
      change: '+5.7%',
      trend: 'up',
      icon: 'TrendingUp'
    }
  ];

  const chartOptions = [
    { id: 'engagement', label: 'Engagement Trends', icon: 'Heart' },
    { id: 'reach', label: 'Reach Analysis', icon: 'Eye' },
    { id: 'platform', label: 'Platform Distribution', icon: 'PieChart' },
    { id: 'performance', label: 'Performance Comparison', icon: 'BarChart3' }
  ];

  const formatDate = (dateStr) => {
    return new Date(dateStr)?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 elevation-2">
          <p className="text-sm font-medium text-foreground mb-2">
            {formatDate(label)}
          </p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value?.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (activeChart) {
      case 'engagement':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatDate}
                stroke="var(--color-muted-foreground)"
              />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="engagement" 
                stroke="var(--color-primary)" 
                strokeWidth={2}
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'reach':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatDate}
                stroke="var(--color-muted-foreground)"
              />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="reach" 
                fill="var(--color-accent)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'platform':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={platformData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {platformData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'performance':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatDate}
                stroke="var(--color-muted-foreground)"
              />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="engagement" 
                stroke="var(--color-primary)" 
                strokeWidth={2}
                name="Engagement"
              />
              <Line 
                type="monotone" 
                dataKey="clicks" 
                stroke="var(--color-accent)" 
                strokeWidth={2}
                name="Clicks"
              />
            </LineChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics?.map((metric) => (
          <div key={metric?.title} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={metric?.icon} size={16} className="text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">{metric?.title}</span>
              </div>
              <div className={`flex items-center space-x-1 ${
                metric?.trend === 'up' ? 'text-success' : 'text-error'
              }`}>
                <Icon 
                  name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                  size={14} 
                />
                <span className="text-xs font-medium">{metric?.change}</span>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-foreground">{metric?.value}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Chart Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Performance Analytics</h3>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Download" iconSize={16}>
              Export
            </Button>
            <Button variant="ghost" size="sm" iconName="RefreshCw" iconSize={16}>
              Refresh
            </Button>
          </div>
        </div>

        {/* Chart Navigation */}
        <div className="flex items-center space-x-1 mb-6 overflow-x-auto">
          {chartOptions?.map((option) => (
            <Button
              key={option?.id}
              variant={activeChart === option?.id ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveChart(option?.id)}
              iconName={option?.icon}
              iconSize={16}
            >
              {option?.label}
            </Button>
          ))}
        </div>

        {/* Chart Container */}
        <div className="w-full">
          {renderChart()}
        </div>

        {/* Chart Insights */}
        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Lightbulb" size={20} className="text-accent mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-foreground mb-1">Key Insights</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Engagement peaked on August 5th with 1,680 interactions</li>
                <li>• Twitter generates 35% of total engagement across platforms</li>
                <li>• Click-through rate decreased by 2.1% compared to last period</li>
                <li>• Weekend posts show 23% lower engagement on average</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCharts;