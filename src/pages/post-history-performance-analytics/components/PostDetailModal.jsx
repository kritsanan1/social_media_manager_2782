import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PostDetailModal = ({ post, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !post) return null;

  const engagementTimeline = [
    { time: '00:00', likes: 12, shares: 3, comments: 1 },
    { time: '02:00', likes: 45, shares: 8, comments: 4 },
    { time: '04:00', likes: 78, shares: 15, comments: 7 },
    { time: '06:00', likes: 156, shares: 32, comments: 18 },
    { time: '08:00', likes: 234, shares: 48, comments: 25 },
    { time: '10:00', likes: 312, shares: 67, comments: 34 },
    { time: '12:00', likes: 398, shares: 89, comments: 42 },
    { time: '14:00', likes: 445, shares: 95, comments: 48 },
    { time: '16:00', likes: 467, shares: 98, comments: 51 },
    { time: '18:00', likes: 478, shares: 102, comments: 53 },
    { time: '20:00', likes: 485, shares: 104, comments: 54 },
    { time: '22:00', likes: 489, shares: 105, comments: 55 }
  ];

  const audienceData = [
    { demographic: 'Age 18-24', percentage: 28, color: '#3B82F6' },
    { demographic: 'Age 25-34', percentage: 35, color: '#10B981' },
    { demographic: 'Age 35-44', percentage: 22, color: '#F59E0B' },
    { demographic: 'Age 45-54', percentage: 12, color: '#EF4444' },
    { demographic: 'Age 55+', percentage: 3, color: '#8B5CF6' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'engagement', label: 'Engagement Timeline', icon: 'TrendingUp' },
    { id: 'audience', label: 'Audience Insights', icon: 'Users' },
    { id: 'performance', label: 'Platform Performance', icon: 'Globe' }
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000)?.toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(1)}K`;
    return num?.toString();
  };

  const getPlatformIcon = (platform) => {
    const icons = {
      twitter: 'Twitter',
      facebook: 'Facebook',
      linkedin: 'Linkedin',
      instagram: 'Instagram'
    };
    return icons?.[platform] || 'Globe';
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-foreground">{formatNumber(post?.reach)}</div>
                <div className="text-sm text-muted-foreground">Reach</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-foreground">{formatNumber(post?.engagement)}</div>
                <div className="text-sm text-muted-foreground">Engagement</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-foreground">{formatNumber(post?.clicks)}</div>
                <div className="text-sm text-muted-foreground">Clicks</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-2xl font-bold text-foreground">
                  {((post?.engagement / post?.reach) * 100)?.toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground">Engagement Rate</div>
              </div>
            </div>
            {/* Post Details */}
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Campaign</h4>
                <p className="text-sm text-muted-foreground">{post?.campaign}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Published</h4>
                <p className="text-sm text-muted-foreground">
                  {new Date(post.publishDate)?.toLocaleString()}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-foreground mb-2">Platforms</h4>
                <div className="flex items-center space-x-2">
                  {post?.platforms?.map((platform) => (
                    <div
                      key={platform}
                      className="flex items-center space-x-2 px-3 py-1 bg-muted rounded-full"
                    >
                      <Icon name={getPlatformIcon(platform)} size={16} />
                      <span className="text-sm capitalize">{platform}</span>
                    </div>
                  ))}
                </div>
              </div>

              {post?.hashtags && (
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Hashtags</h4>
                  <div className="flex flex-wrap gap-2">
                    {post?.hashtags?.map((tag, index) => (
                      <span key={index} className="text-sm text-primary">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'engagement':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-medium text-foreground mb-4">24-Hour Engagement Timeline</h4>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={engagementTimeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--color-card)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="likes" 
                    stroke="var(--color-primary)" 
                    strokeWidth={2}
                    name="Likes"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="shares" 
                    stroke="var(--color-accent)" 
                    strokeWidth={2}
                    name="Shares"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="comments" 
                    stroke="var(--color-success)" 
                    strokeWidth={2}
                    name="Comments"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-primary/10 rounded-lg">
                <Icon name="Heart" size={24} className="mx-auto text-primary mb-2" />
                <div className="text-xl font-bold text-foreground">489</div>
                <div className="text-sm text-muted-foreground">Total Likes</div>
              </div>
              <div className="text-center p-4 bg-accent/10 rounded-lg">
                <Icon name="Share" size={24} className="mx-auto text-accent mb-2" />
                <div className="text-xl font-bold text-foreground">105</div>
                <div className="text-sm text-muted-foreground">Total Shares</div>
              </div>
              <div className="text-center p-4 bg-success/10 rounded-lg">
                <Icon name="MessageCircle" size={24} className="mx-auto text-success mb-2" />
                <div className="text-xl font-bold text-foreground">55</div>
                <div className="text-sm text-muted-foreground">Total Comments</div>
              </div>
            </div>
          </div>
        );

      case 'audience':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-medium text-foreground mb-4">Audience Demographics</h4>
              <div className="space-y-3">
                {audienceData?.map((item) => (
                  <div key={item?.demographic} className="flex items-center space-x-3">
                    <div className="w-24 text-sm text-foreground">{item?.demographic}</div>
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{ 
                          width: `${item?.percentage}%`, 
                          backgroundColor: item?.color 
                        }}
                      ></div>
                    </div>
                    <div className="w-12 text-sm font-medium text-foreground text-right">
                      {item?.percentage}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h5 className="text-sm font-medium text-foreground mb-3">Top Locations</h5>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">United States</span>
                    <span className="text-foreground font-medium">42%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">United Kingdom</span>
                    <span className="text-foreground font-medium">18%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Canada</span>
                    <span className="text-foreground font-medium">12%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Australia</span>
                    <span className="text-foreground font-medium">8%</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-sm font-medium text-foreground mb-3">Gender Split</h5>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Female</span>
                    <span className="text-foreground font-medium">58%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Male</span>
                    <span className="text-foreground font-medium">41%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Other</span>
                    <span className="text-foreground font-medium">1%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'performance':
        return (
          <div className="space-y-6">
            <h4 className="text-lg font-medium text-foreground">Platform Performance Breakdown</h4>
            <div className="space-y-4">
              {post?.platforms?.map((platform) => {
                const platformMetrics = {
                  twitter: { reach: 45000, engagement: 1200, clicks: 180, rate: 2.7 },
                  facebook: { reach: 32000, engagement: 890, clicks: 120, rate: 2.8 },
                  linkedin: { reach: 18000, engagement: 540, clicks: 95, rate: 3.0 },
                  instagram: { reach: 12500, engagement: 380, clicks: 45, rate: 3.0 }
                };

                const metrics = platformMetrics?.[platform] || { reach: 0, engagement: 0, clicks: 0, rate: 0 };

                return (
                  <div key={platform} className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Icon name={getPlatformIcon(platform)} size={24} />
                        <h5 className="text-lg font-medium text-foreground capitalize">{platform}</h5>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {metrics?.rate}% engagement rate
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-xl font-bold text-foreground">
                          {formatNumber(metrics?.reach)}
                        </div>
                        <div className="text-sm text-muted-foreground">Reach</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-foreground">
                          {formatNumber(metrics?.engagement)}
                        </div>
                        <div className="text-sm text-muted-foreground">Engagement</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-foreground">
                          {formatNumber(metrics?.clicks)}
                        </div>
                        <div className="text-sm text-muted-foreground">Clicks</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100 p-4">
      <div className="bg-card rounded-lg border border-border max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Post Analytics</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content Preview */}
        <div className="p-6 border-b border-border">
          <div className="flex items-start space-x-4">
            {post?.thumbnail && (
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={post?.thumbnail}
                  alt="Post thumbnail"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <p className="text-foreground font-medium line-clamp-3">{post?.content}</p>
              <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                <span>Published: {new Date(post.publishDate)?.toLocaleDateString()}</span>
                <span>•</span>
                <span>Campaign: {post?.campaign}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-1 px-6 border-b border-border">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {renderTabContent()}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border bg-muted/30">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Last updated: {new Date()?.toLocaleString()}</span>
            <span>•</span>
            <span>Data synced 5 minutes ago</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Download" iconSize={16}>
              Export Report
            </Button>
            <Button variant="ghost" size="sm" iconName="ExternalLink" iconSize={16}>
              View on Platform
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetailModal;