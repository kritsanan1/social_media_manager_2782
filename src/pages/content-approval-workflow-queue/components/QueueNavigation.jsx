import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QueueNavigation = ({ 
  selectedQueue, 
  onQueueSelect, 
  queueCounts, 
  reviewerCounts,
  onFilterChange,
  activeFilters 
}) => {
  const [expandedSections, setExpandedSections] = useState({
    queues: true,
    reviewers: true,
    filters: false
  });

  const queueCategories = [
    {
      id: 'pending',
      name: 'Pending Review',
      icon: 'Clock',
      count: queueCounts?.pending || 0,
      priority: 'high',
      color: 'text-warning'
    },
    {
      id: 'legal',
      name: 'Legal Review',
      icon: 'Scale',
      count: queueCounts?.legal || 0,
      priority: 'critical',
      color: 'text-error'
    },
    {
      id: 'brand',
      name: 'Brand Review',
      icon: 'Shield',
      count: queueCounts?.brand || 0,
      priority: 'medium',
      color: 'text-primary'
    },
    {
      id: 'management',
      name: 'Management Review',
      icon: 'Crown',
      count: queueCounts?.management || 0,
      priority: 'high',
      color: 'text-accent'
    },
    {
      id: 'approved',
      name: 'Approved',
      icon: 'CheckCircle',
      count: queueCounts?.approved || 0,
      priority: 'low',
      color: 'text-success'
    },
    {
      id: 'rejected',
      name: 'Rejected',
      icon: 'XCircle',
      count: queueCounts?.rejected || 0,
      priority: 'low',
      color: 'text-error'
    }
  ];

  const reviewerQueues = [
    {
      id: 'sarah-legal',
      name: 'Sarah Chen',
      role: 'Legal Counsel',
      count: reviewerCounts?.sarah || 0,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
    },
    {
      id: 'mike-brand',
      name: 'Mike Rodriguez',
      role: 'Brand Manager',
      count: reviewerCounts?.mike || 0,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face'
    },
    {
      id: 'lisa-mgmt',
      name: 'Lisa Thompson',
      role: 'Marketing Director',
      count: reviewerCounts?.lisa || 0,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face'
    }
  ];

  const filterOptions = [
    { id: 'urgent', label: 'Urgent Only', icon: 'AlertTriangle' },
    { id: 'overdue', label: 'Overdue SLA', icon: 'Clock' },
    { id: 'my-submissions', label: 'My Submissions', icon: 'User' },
    { id: 'campaign', label: 'Campaign Posts', icon: 'Target' }
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      critical: 'bg-error text-error-foreground',
      high: 'bg-warning text-warning-foreground',
      medium: 'bg-primary text-primary-foreground',
      low: 'bg-muted text-muted-foreground'
    };
    return colors?.[priority] || colors?.low;
  };

  return (
    <div className="h-full bg-card border-r border-border overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Approval Queues</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {Object.values(queueCounts)?.reduce((a, b) => a + b, 0)} items pending
        </p>
      </div>
      {/* Queue Categories */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-foreground">Review Queues</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleSection('queues')}
            className="h-6 w-6"
          >
            <Icon 
              name={expandedSections?.queues ? 'ChevronDown' : 'ChevronRight'} 
              size={14} 
            />
          </Button>
        </div>

        {expandedSections?.queues && (
          <div className="space-y-1">
            {queueCategories?.map((queue) => (
              <button
                key={queue?.id}
                onClick={() => onQueueSelect(queue?.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-micro hover:bg-muted ${
                  selectedQueue === queue?.id ? 'bg-primary/10 border border-primary/20' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={queue?.icon} 
                    size={16} 
                    className={queue?.color}
                  />
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {queue?.name}
                    </div>
                    <div className={`text-xs px-2 py-0.5 rounded-full inline-block mt-1 ${getPriorityBadge(queue?.priority)}`}>
                      {queue?.priority}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold text-foreground">
                    {queue?.count}
                  </span>
                  {queue?.count > 0 && (
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Reviewer Queues */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-foreground">By Reviewer</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleSection('reviewers')}
            className="h-6 w-6"
          >
            <Icon 
              name={expandedSections?.reviewers ? 'ChevronDown' : 'ChevronRight'} 
              size={14} 
            />
          </Button>
        </div>

        {expandedSections?.reviewers && (
          <div className="space-y-2">
            {reviewerQueues?.map((reviewer) => (
              <button
                key={reviewer?.id}
                onClick={() => onQueueSelect(reviewer?.id)}
                className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-micro hover:bg-muted ${
                  selectedQueue === reviewer?.id ? 'bg-primary/10 border border-primary/20' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden">
                    <img 
                      src={reviewer?.avatar} 
                      alt={reviewer?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {reviewer?.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {reviewer?.role}
                    </div>
                  </div>
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {reviewer?.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Quick Filters */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-foreground">Quick Filters</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleSection('filters')}
            className="h-6 w-6"
          >
            <Icon 
              name={expandedSections?.filters ? 'ChevronDown' : 'ChevronRight'} 
              size={14} 
            />
          </Button>
        </div>

        {expandedSections?.filters && (
          <div className="space-y-1">
            {filterOptions?.map((filter) => (
              <button
                key={filter?.id}
                onClick={() => onFilterChange(filter?.id)}
                className={`w-full flex items-center space-x-3 p-2 rounded-lg text-left transition-micro hover:bg-muted ${
                  activeFilters?.includes(filter?.id) ? 'bg-accent/10 text-accent' : 'text-muted-foreground'
                }`}
              >
                <Icon name={filter?.icon} size={14} />
                <span className="text-sm">{filter?.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {/* SLA Status */}
      <div className="p-4 border-t border-border">
        <h3 className="text-sm font-medium text-foreground mb-3">SLA Status</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">On Time</span>
            <span className="text-xs font-medium text-success">85%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-success h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Avg. Review Time</span>
            <span className="font-medium text-foreground">2.4h</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueueNavigation;