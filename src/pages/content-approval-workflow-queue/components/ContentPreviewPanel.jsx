import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ContentPreviewPanel = ({ 
  selectedContent, 
  onBulkAction, 
  selectedItems, 
  onItemSelect,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange 
}) => {
  const [selectAll, setSelectAll] = useState(false);

  const mockContent = [
    {
      id: 'post-001',
      title: 'Q4 Product Launch Campaign',
      content: `🚀 Exciting news! Our revolutionary AI-powered analytics platform is launching this quarter.\n\nKey features:\n• Real-time data processing\n• Advanced machine learning insights\n• Seamless integration with existing tools\n\nJoin us for the virtual launch event on December 15th. Register now! #Innovation #AI #ProductLaunch`,
      platform: 'LinkedIn',
      submitter: {
        name: 'Alex Johnson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
        role: 'Content Manager'
      },
      submittedAt: new Date('2025-01-06T10:30:00'),
      priority: 'high',
      reviewStage: 'Legal Review',
      slaDeadline: new Date('2025-01-06T18:00:00'),
      media: [
        {
          type: 'image',
          url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
          alt: 'AI Analytics Dashboard'
        }
      ],
      campaign: 'Q4 Product Launch',
      tags: ['product-launch', 'ai', 'analytics'],
      brandCompliance: {
        status: 'passed',
        score: 92,
        issues: []
      },
      contentScan: {
        sentiment: 'positive',
        readability: 'good',
        compliance: 'approved'
      }
    },
    {
      id: 'post-002',
      title: 'Holiday Season Promotion',
      content: `🎄 Holiday Special: 40% off all premium plans!\n\nLimited time offer valid until December 31st.\n\nUse code: HOLIDAY2025\n\n✨ Perfect time to upgrade your business tools\n✨ No setup fees\n✨ 24/7 customer support included\n\nDon't miss out! #HolidayDeals #BusinessTools #Promotion`,
      platform: 'Twitter',
      submitter: {
        name: 'Maria Garcia',avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',role: 'Marketing Specialist'
      },
      submittedAt: new Date('2025-01-06T09:15:00'),priority: 'urgent',reviewStage: 'Brand Review',slaDeadline: new Date('2025-01-06T16:00:00'),
      media: [],
      campaign: 'Holiday Promotions',
      tags: ['promotion', 'holiday', 'discount'],
      brandCompliance: {
        status: 'warning',
        score: 78,
        issues: ['Discount percentage needs legal approval']
      },
      contentScan: {
        sentiment: 'positive',readability: 'excellent',compliance: 'review-needed'
      }
    },
    {
      id: 'post-003',title: 'Industry Thought Leadership',
      content: `The future of remote work is here. 🌐\n\nOur latest research shows:\n📊 73% increase in productivity\n📊 45% reduction in operational costs\n📊 89% employee satisfaction rate\n\nRead our comprehensive whitepaper on digital transformation strategies that are reshaping the modern workplace.\n\nLink in bio. #RemoteWork #DigitalTransformation #FutureOfWork`,
      platform: 'Facebook',
      submitter: {
        name: 'David Chen',avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',role: 'Content Strategist'
      },
      submittedAt: new Date('2025-01-06T08:45:00'),priority: 'medium',reviewStage: 'Management Review',slaDeadline: new Date('2025-01-07T12:00:00'),
      media: [
        {
          type: 'image',url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',alt: 'Remote work statistics infographic'
        }
      ],
      campaign: 'Thought Leadership',
      tags: ['research', 'remote-work', 'statistics'],
      brandCompliance: {
        status: 'passed',
        score: 95,
        issues: []
      },
      contentScan: {
        sentiment: 'neutral',readability: 'good',compliance: 'approved'
      }
    }
  ];

  const getPriorityColor = (priority) => {
    const colors = {
      urgent: 'text-error',
      high: 'text-warning',
      medium: 'text-primary',
      low: 'text-muted-foreground'
    };
    return colors?.[priority] || colors?.low;
  };

  const getPlatformIcon = (platform) => {
    const icons = {
      LinkedIn: 'Linkedin',
      Twitter: 'Twitter',
      Facebook: 'Facebook',
      Instagram: 'Instagram'
    };
    return icons?.[platform] || 'Globe';
  };

  const getTimeRemaining = (deadline) => {
    const now = new Date();
    const diff = deadline?.getTime() - now?.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (diff < 0) return 'Overdue';
    if (hours < 1) return `${minutes}m`;
    return `${hours}h ${minutes}m`;
  };

  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    if (newSelectAll) {
      mockContent?.forEach(item => onItemSelect(item?.id, true));
    } else {
      mockContent?.forEach(item => onItemSelect(item?.id, false));
    }
  };

  const getComplianceColor = (status) => {
    const colors = {
      passed: 'text-success',
      warning: 'text-warning',
      failed: 'text-error'
    };
    return colors?.[status] || colors?.warning;
  };

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Toolbar */}
      <div className="p-4 border-b border-border bg-card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold text-foreground">
              Content Review Queue
            </h2>
            <span className="text-sm text-muted-foreground">
              {mockContent?.length} items
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewModeChange(viewMode === 'list' ? 'grid' : 'list')}
              iconName={viewMode === 'list' ? 'Grid3X3' : 'List'}
              iconPosition="left"
            >
              {viewMode === 'list' ? 'Grid' : 'List'}
            </Button>
            
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm bg-background text-foreground"
            >
              <option value="deadline">Sort by Deadline</option>
              <option value="priority">Sort by Priority</option>
              <option value="submitted">Sort by Submitted</option>
              <option value="stage">Sort by Stage</option>
            </select>
          </div>
        </div>

        {/* Bulk Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectAll}
                onChange={handleSelectAll}
                className="rounded border-border"
              />
              <span className="text-sm text-foreground">Select All</span>
            </label>
            
            {selectedItems?.length > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  {selectedItems?.length} selected
                </span>
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => onBulkAction('approve')}
                  iconName="Check"
                  iconPosition="left"
                >
                  Approve
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => onBulkAction('reject')}
                  iconName="X"
                  iconPosition="left"
                >
                  Reject
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onBulkAction('request-revision')}
                  iconName="Edit"
                  iconPosition="left"
                >
                  Request Revision
                </Button>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-muted-foreground">Shortcuts:</span>
            <kbd className="px-2 py-1 text-xs bg-muted rounded">Shift+A</kbd>
            <span className="text-xs text-muted-foreground">Approve All</span>
          </div>
        </div>
      </div>
      {/* Content List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {mockContent?.map((item) => (
            <div
              key={item?.id}
              className={`bg-card border border-border rounded-lg p-4 transition-micro hover:elevation-1 ${
                selectedItems?.includes(item?.id) ? 'ring-2 ring-primary/20 border-primary/30' : ''
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={selectedItems?.includes(item?.id)}
                    onChange={(e) => onItemSelect(item?.id, e?.target?.checked)}
                    className="mt-1 rounded border-border"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-foreground">{item?.title}</h3>
                      <Icon 
                        name={getPlatformIcon(item?.platform)} 
                        size={16} 
                        className="text-muted-foreground" 
                      />
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <img
                          src={item?.submitter?.avatar}
                          alt={item?.submitter?.name}
                          className="w-4 h-4 rounded-full"
                        />
                        <span>{item?.submitter?.name}</span>
                      </div>
                      <span>•</span>
                      <span>{item?.submittedAt?.toLocaleDateString()}</span>
                      <span>•</span>
                      <span className={getPriorityColor(item?.priority)}>
                        {item?.priority?.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* SLA Timer */}
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">
                    {getTimeRemaining(item?.slaDeadline)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item?.reviewStage}
                  </div>
                </div>
              </div>

              {/* Content Preview */}
              <div className="mb-3">
                <div className="bg-muted/50 rounded-lg p-3 text-sm text-foreground whitespace-pre-wrap">
                  {item?.content?.length > 200 
                    ? `${item?.content?.substring(0, 200)}...` 
                    : item?.content
                  }
                </div>
                
                {item?.media?.length > 0 && (
                  <div className="mt-2 flex space-x-2">
                    {item?.media?.map((media, index) => (
                      <div key={index} className="w-16 h-16 rounded-lg overflow-hidden">
                        <Image
                          src={media?.url}
                          alt={media?.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Compliance Status */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="Shield" size={14} />
                    <span className="text-xs text-muted-foreground">Brand:</span>
                    <span className={`text-xs font-medium ${getComplianceColor(item?.brandCompliance?.status)}`}>
                      {item?.brandCompliance?.score}%
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Icon name="Search" size={14} />
                    <span className="text-xs text-muted-foreground">Scan:</span>
                    <span className={`text-xs font-medium ${getComplianceColor(item?.contentScan?.compliance === 'approved' ? 'passed' : 'warning')}`}>
                      {item?.contentScan?.compliance}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-1">
                  {item?.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Campaign Context */}
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Icon name="Target" size={12} />
                  <span>Campaign: {item?.campaign}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span>ID: {item?.id}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentPreviewPanel;