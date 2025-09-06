import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const ActionPanel = ({ 
  selectedContent, 
  onApprove, 
  onReject, 
  onRequestRevision,
  onAssignReviewer 
}) => {
  const [activeTab, setActiveTab] = useState('actions');
  const [comment, setComment] = useState('');
  const [revisionReason, setRevisionReason] = useState('');
  const [selectedReviewer, setSelectedReviewer] = useState('');

  const mockComments = [
    {
      id: 1,
      author: {
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
        role: 'Legal Counsel'
      },
      content: 'The discount percentage mentioned needs legal approval before we can proceed. Please provide documentation for the 40% discount authorization.',
      timestamp: new Date('2025-01-06T14:30:00'),
      type: 'concern'
    },
    {
      id: 2,
      author: {
        name: 'Mike Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
        role: 'Brand Manager'
      },
      content: 'Brand guidelines look good. The messaging aligns with our Q4 campaign strategy. Ready for final approval.',
      timestamp: new Date('2025-01-06T13:15:00'),
      type: 'approval'
    },
    {
      id: 3,
      author: {
        name: 'Alex Johnson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
        role: 'Content Manager'
      },
      content: 'Updated the copy based on previous feedback. Changed the CTA and added compliance disclaimer as requested.',
      timestamp: new Date('2025-01-06T12:45:00'),
      type: 'update'
    }
  ];

  const reviewers = [
    {
      id: 'sarah-legal',
      name: 'Sarah Chen',
      role: 'Legal Counsel',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
      workload: 12,
      avgTime: '2.1h'
    },
    {
      id: 'mike-brand',
      name: 'Mike Rodriguez',
      role: 'Brand Manager',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
      workload: 8,
      avgTime: '1.8h'
    },
    {
      id: 'lisa-mgmt',
      name: 'Lisa Thompson',
      role: 'Marketing Director',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
      workload: 5,
      avgTime: '3.2h'
    }
  ];

  const revisionReasons = [
    'Brand guidelines compliance',
    'Legal review required',
    'Content accuracy',
    'Tone and messaging',
    'Visual assets quality',
    'Campaign alignment',
    'Compliance requirements',
    'Other (specify below)'
  ];

  const getCommentTypeIcon = (type) => {
    const icons = {
      concern: 'AlertTriangle',
      approval: 'CheckCircle',
      update: 'Edit',
      question: 'HelpCircle'
    };
    return icons?.[type] || 'MessageCircle';
  };

  const getCommentTypeColor = (type) => {
    const colors = {
      concern: 'text-warning',
      approval: 'text-success',
      update: 'text-primary',
      question: 'text-muted-foreground'
    };
    return colors?.[type] || 'text-muted-foreground';
  };

  const handleAddComment = () => {
    if (comment?.trim()) {
      // Handle comment submission
      console.log('Adding comment:', comment);
      setComment('');
    }
  };

  const handleApprove = () => {
    onApprove(selectedContent?.id, comment);
    setComment('');
  };

  const handleReject = () => {
    onReject(selectedContent?.id, comment);
    setComment('');
  };

  const handleRequestRevision = () => {
    onRequestRevision(selectedContent?.id, revisionReason, comment);
    setRevisionReason('');
    setComment('');
  };

  if (!selectedContent) {
    return (
      <div className="h-full bg-card border-l border-border flex items-center justify-center">
        <div className="text-center">
          <Icon name="FileText" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Content Selected</h3>
          <p className="text-sm text-muted-foreground">
            Select a content item from the queue to review and take action.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-card border-l border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground mb-2">Review Actions</h3>
        <div className="text-sm text-muted-foreground">
          {selectedContent?.title}
        </div>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex">
          {[
            { id: 'actions', label: 'Actions', icon: 'Settings' },
            { id: 'comments', label: 'Comments', icon: 'MessageCircle' },
            { id: 'history', label: 'History', icon: 'Clock' }
          ]?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-micro ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'actions' && (
          <div className="p-4 space-y-6">
            {/* Quick Actions */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <Button
                  variant="success"
                  fullWidth
                  onClick={handleApprove}
                  iconName="Check"
                  iconPosition="left"
                >
                  Approve Content
                </Button>
                <Button
                  variant="destructive"
                  fullWidth
                  onClick={handleReject}
                  iconName="X"
                  iconPosition="left"
                >
                  Reject Content
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={handleRequestRevision}
                  iconName="Edit"
                  iconPosition="left"
                >
                  Request Revision
                </Button>
              </div>
            </div>

            {/* Revision Reasons */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Revision Reason</h4>
              <div className="space-y-2">
                {revisionReasons?.map((reason) => (
                  <label key={reason} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="revisionReason"
                      value={reason}
                      checked={revisionReason === reason}
                      onChange={(e) => setRevisionReason(e?.target?.value)}
                      className="text-primary"
                    />
                    <span className="text-sm text-foreground">{reason}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Assign Reviewer */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Assign Reviewer</h4>
              <div className="space-y-2">
                {reviewers?.map((reviewer) => (
                  <button
                    key={reviewer?.id}
                    onClick={() => setSelectedReviewer(reviewer?.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-micro ${
                      selectedReviewer === reviewer?.id
                        ? 'border-primary bg-primary/5' :'border-border hover:bg-muted'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={reviewer?.avatar}
                        alt={reviewer?.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="text-left">
                        <div className="text-sm font-medium text-foreground">
                          {reviewer?.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {reviewer?.role}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">
                        {reviewer?.workload} items
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Avg: {reviewer?.avgTime}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Add Comment</h4>
              <textarea
                value={comment}
                onChange={(e) => setComment(e?.target?.value)}
                placeholder="Add your review comments..."
                className="w-full p-3 border border-border rounded-lg text-sm bg-background text-foreground resize-none"
                rows={4}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddComment}
                className="mt-2"
                iconName="Send"
                iconPosition="left"
              >
                Add Comment
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'comments' && (
          <div className="p-4">
            <div className="space-y-4">
              {mockComments?.map((commentItem) => (
                <div key={commentItem?.id} className="flex space-x-3">
                  <img
                    src={commentItem?.author?.avatar}
                    alt={commentItem?.author?.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-foreground">
                        {commentItem?.author?.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {commentItem?.author?.role}
                      </span>
                      <Icon
                        name={getCommentTypeIcon(commentItem?.type)}
                        size={12}
                        className={getCommentTypeColor(commentItem?.type)}
                      />
                    </div>
                    <div className="text-sm text-foreground mb-2">
                      {commentItem?.content}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {commentItem?.timestamp?.toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Comment */}
            <div className="mt-6 pt-4 border-t border-border">
              <textarea
                value={comment}
                onChange={(e) => setComment(e?.target?.value)}
                placeholder="Add a comment..."
                className="w-full p-3 border border-border rounded-lg text-sm bg-background text-foreground resize-none"
                rows={3}
              />
              <Button
                variant="primary"
                size="sm"
                onClick={handleAddComment}
                className="mt-2"
                iconName="Send"
                iconPosition="left"
              >
                Post Comment
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="p-4">
            <div className="space-y-4">
              {[
                {
                  action: 'Submitted for review',
                  user: 'Alex Johnson',
                  timestamp: new Date('2025-01-06T10:30:00'),
                  icon: 'Upload',
                  color: 'text-primary'
                },
                {
                  action: 'Assigned to Legal Review',
                  user: 'System',
                  timestamp: new Date('2025-01-06T10:32:00'),
                  icon: 'UserPlus',
                  color: 'text-muted-foreground'
                },
                {
                  action: 'Brand compliance check passed',
                  user: 'Automated System',
                  timestamp: new Date('2025-01-06T10:35:00'),
                  icon: 'Shield',
                  color: 'text-success'
                },
                {
                  action: 'Comment added',
                  user: 'Sarah Chen',
                  timestamp: new Date('2025-01-06T14:30:00'),
                  icon: 'MessageCircle',
                  color: 'text-warning'
                }
              ]?.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full bg-muted ${item?.color}`}>
                    <Icon name={item?.icon} size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">
                      {item?.action}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      by {item?.user} • {item?.timestamp?.toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActionPanel;