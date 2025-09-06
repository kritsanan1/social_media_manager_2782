import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import QueueNavigation from './components/QueueNavigation';
import ContentPreviewPanel from './components/ContentPreviewPanel';
import ActionPanel from './components/ActionPanel';
import ApprovalAnalytics from './components/ApprovalAnalytics';

const ContentApprovalWorkflowQueue = () => {
  const [selectedQueue, setSelectedQueue] = useState('pending');
  const [selectedContent, setSelectedContent] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [sortBy, setSortBy] = useState('deadline');
  const [viewMode, setViewMode] = useState('list');
  const [activeFilters, setActiveFilters] = useState([]);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock data for queue counts
  const queueCounts = {
    pending: 23,
    legal: 8,
    brand: 12,
    management: 5,
    approved: 156,
    rejected: 24
  };

  const reviewerCounts = {
    sarah: 8,
    mike: 12,
    lisa: 5
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e?.shiftKey && e?.key === 'A') {
        e?.preventDefault();
        handleBulkAction('approve');
      }
      if (e?.ctrlKey && e?.key === 'r') {
        e?.preventDefault();
        handleBulkAction('request-revision');
      }
      if (e?.key === 'Escape') {
        setSelectedItems([]);
        setSelectedContent(null);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedItems]);

  const handleQueueSelect = (queueId) => {
    setSelectedQueue(queueId);
    setSelectedContent(null);
    setSelectedItems([]);
  };

  const handleItemSelect = (itemId, selected) => {
    if (selected) {
      setSelectedItems(prev => [...prev, itemId]);
    } else {
      setSelectedItems(prev => prev?.filter(id => id !== itemId));
    }
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk ${action} for items:`, selectedItems);
    // Handle bulk actions
    switch (action) {
      case 'approve':
        // Bulk approve logic
        break;
      case 'reject':
        // Bulk reject logic
        break;
      case 'request-revision':
        // Bulk revision request logic
        break;
      default:
        break;
    }
    setSelectedItems([]);
  };

  const handleApprove = (contentId, comment) => {
    console.log('Approving content:', contentId, 'with comment:', comment);
    // Handle approval logic
  };

  const handleReject = (contentId, comment) => {
    console.log('Rejecting content:', contentId, 'with comment:', comment);
    // Handle rejection logic
  };

  const handleRequestRevision = (contentId, reason, comment) => {
    console.log('Requesting revision for:', contentId, 'reason:', reason, 'comment:', comment);
    // Handle revision request logic
  };

  const handleAssignReviewer = (contentId, reviewerId) => {
    console.log('Assigning reviewer:', reviewerId, 'to content:', contentId);
    // Handle reviewer assignment logic
  };

  const handleFilterChange = (filterId) => {
    setActiveFilters(prev => 
      prev?.includes(filterId) 
        ? prev?.filter(id => id !== filterId)
        : [...prev, filterId]
    );
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
  };

  const handleViewModeChange = (newViewMode) => {
    setViewMode(newViewMode);
  };

  return (
    <>
      <Helmet>
        <title>Content Approval Workflow Queue - Social Media Manager</title>
        <meta name="description" content="Centralized approval management system for content review processes with role-based queues and batch approval capabilities." />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="lg:hidden"
              >
                <Icon name="Menu" size={20} />
              </Button>
              
              <div>
                <h1 className="text-2xl font-bold text-foreground">Content Approval Queue</h1>
                <p className="text-sm text-muted-foreground">
                  Manage content review workflows and approval processes
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {/* SLA Status Indicator */}
              <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-success/10 text-success rounded-lg">
                <Icon name="Clock" size={16} />
                <span className="text-sm font-medium">85% On-Time</span>
              </div>

              {/* Notifications */}
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <Icon name="Bell" size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full"></span>
              </Button>

              {/* Analytics */}
              <Button
                variant="outline"
                onClick={() => setShowAnalytics(true)}
                iconName="BarChart3"
                iconPosition="left"
              >
                Analytics
              </Button>

              {/* Emergency Approval */}
              <Button
                variant="destructive"
                iconName="Zap"
                iconPosition="left"
              >
                Emergency Approval
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex h-[calc(100vh-80px)]">
          {/* Left Panel - Queue Navigation */}
          <div className={`${sidebarCollapsed ? 'w-0' : 'w-80'} transition-all duration-300 overflow-hidden lg:w-80`}>
            <QueueNavigation
              selectedQueue={selectedQueue}
              onQueueSelect={handleQueueSelect}
              queueCounts={queueCounts}
              reviewerCounts={reviewerCounts}
              onFilterChange={handleFilterChange}
              activeFilters={activeFilters}
            />
          </div>

          {/* Center Panel - Content Preview */}
          <div className="flex-1 min-w-0">
            <ContentPreviewPanel
              selectedContent={selectedContent}
              onBulkAction={handleBulkAction}
              selectedItems={selectedItems}
              onItemSelect={handleItemSelect}
              sortBy={sortBy}
              onSortChange={handleSortChange}
              viewMode={viewMode}
              onViewModeChange={handleViewModeChange}
            />
          </div>

          {/* Right Panel - Action Panel */}
          <div className="w-96 hidden xl:block">
            <ActionPanel
              selectedContent={selectedContent}
              onApprove={handleApprove}
              onReject={handleReject}
              onRequestRevision={handleRequestRevision}
              onAssignReviewer={handleAssignReviewer}
            />
          </div>
        </div>

        {/* Mobile Action Panel Overlay */}
        {selectedContent && (
          <div className="xl:hidden fixed inset-0 bg-black/50 z-50 flex items-end">
            <div className="bg-card w-full max-h-[80vh] rounded-t-lg overflow-y-auto">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Review Actions</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedContent(null)}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
              <ActionPanel
                selectedContent={selectedContent}
                onApprove={handleApprove}
                onReject={handleReject}
                onRequestRevision={handleRequestRevision}
                onAssignReviewer={handleAssignReviewer}
              />
            </div>
          </div>
        )}

        {/* Analytics Modal */}
        <ApprovalAnalytics
          isVisible={showAnalytics}
          onClose={() => setShowAnalytics(false)}
        />

        {/* Floating Action Button for Mobile */}
        <div className="xl:hidden fixed bottom-6 right-6 z-40">
          <Button
            variant="primary"
            size="icon"
            className="w-14 h-14 rounded-full shadow-lg"
            onClick={() => setShowAnalytics(true)}
          >
            <Icon name="BarChart3" size={24} />
          </Button>
        </div>

        {/* Keyboard Shortcuts Help */}
        <div className="fixed bottom-4 left-4 bg-card border border-border rounded-lg p-3 text-xs text-muted-foreground hidden lg:block">
          <div className="space-y-1">
            <div><kbd className="px-1 py-0.5 bg-muted rounded">Shift+A</kbd> Approve All</div>
            <div><kbd className="px-1 py-0.5 bg-muted rounded">Ctrl+R</kbd> Request Revision</div>
            <div><kbd className="px-1 py-0.5 bg-muted rounded">Esc</kbd> Clear Selection</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContentApprovalWorkflowQueue;