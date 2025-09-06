import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FilterSidebar from './components/FilterSidebar';
import PostDataGrid from './components/PostDataGrid';
import BulkActionsBar from './components/BulkActionsBar';
import PerformanceCharts from './components/PerformanceCharts';
import PostDetailModal from './components/PostDetailModal';

const PostHistoryPerformanceAnalytics = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCharts, setShowCharts] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: 'publishDate', direction: 'desc' });
  const [filters, setFilters] = useState({
    platform: 'all',
    status: 'all',
    campaign: 'all',
    dateRange: 'last-30-days',
    engagement: 'all',
    searchQuery: '',
    showCostData: false,
    showROIMetrics: false
  });
  const [savedPresets, setSavedPresets] = useState([
    { id: 1, name: 'High Engagement Posts', filters: { engagement: 'high', platform: 'all' } },
    { id: 2, name: 'Twitter Campaign Analysis', filters: { platform: 'twitter', campaign: 'q4-launch' } }
  ]);

  // Mock posts data
  const mockPosts = [
    {
      id: 1,
      content: "Excited to announce our new product launch! 🚀 Revolutionary features that will change how you work. Join us for the live demo tomorrow at 2 PM EST. #ProductLaunch #Innovation #TechNews",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      platforms: ['twitter', 'linkedin', 'facebook'],
      publishDate: '2024-09-05T14:30:00Z',
      campaign: 'Q4 Product Launch',
      status: 'published',
      reach: 45000,
      engagement: 1250,
      clicks: 320,
      shares: 89,
      comments: 45,
      cost: 150.00,
      roi: 12.5,
      hashtags: ['ProductLaunch', 'Innovation', 'TechNews']
    },
    {
      id: 2,
      content: "Behind the scenes: Our development team working on cutting-edge AI features. The future of automation is here! 🤖 #AI #Development #TeamWork",
      thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
      platforms: ['twitter', 'instagram'],
      publishDate: '2024-09-04T10:15:00Z',
      campaign: 'Brand Awareness',
      status: 'published',
      reach: 32000,
      engagement: 890,
      clicks: 180,
      shares: 56,
      comments: 23,
      cost: 75.00,
      roi: 8.3,
      hashtags: ['AI', 'Development', 'TeamWork']
    },
    {
      id: 3,
      content: "Customer success story: How @CompanyXYZ increased their productivity by 300% using our platform. Read the full case study in our blog. 📈 #CustomerSuccess #CaseStudy",
      thumbnail: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop",
      platforms: ['linkedin', 'facebook'],
      publishDate: '2024-09-03T16:45:00Z',
      campaign: 'Customer Retention',
      status: 'published',
      reach: 28000,
      engagement: 1450,
      clicks: 410,
      shares: 125,
      comments: 67,
      cost: 120.00,
      roi: 18.7,
      hashtags: ['CustomerSuccess', 'CaseStudy']
    },
    {
      id: 4,
      content: "Join us at TechConf 2024! Our CEO will be speaking about the future of digital transformation. Limited seats available. Register now! 🎤 #TechConf2024 #DigitalTransformation",
      thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
      platforms: ['twitter', 'linkedin'],
      publishDate: '2024-09-02T09:00:00Z',
      campaign: 'Holiday Campaign 2024',
      status: 'published',
      reach: 38000,
      engagement: 1100,
      clicks: 350,
      shares: 78,
      comments: 34,
      cost: 200.00,
      roi: 15.2,
      hashtags: ['TechConf2024', 'DigitalTransformation']
    },
    {
      id: 5,
      content: "Weekly tip: 5 ways to optimize your workflow using our advanced features. Swipe through to see all tips! 💡 #ProductivityTips #WorkflowOptimization",
      thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      platforms: ['instagram', 'facebook'],
      publishDate: '2024-09-01T12:30:00Z',
      campaign: 'Brand Awareness',
      status: 'published',
      reach: 22000,
      engagement: 680,
      clicks: 95,
      shares: 34,
      comments: 18,
      cost: 50.00,
      roi: 6.8,
      hashtags: ['ProductivityTips', 'WorkflowOptimization']
    },
    {
      id: 6,
      content: "Scheduled post for tomorrow\'s product announcement. Final review needed before publishing. 🔍 #ProductAnnouncement #ComingSoon",
      thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=300&fit=crop",
      platforms: ['twitter', 'facebook', 'linkedin'],
      publishDate: '2024-09-07T15:00:00Z',
      campaign: 'Q4 Product Launch',
      status: 'scheduled',
      reach: 0,
      engagement: 0,
      clicks: 0,
      shares: 0,
      comments: 0,
      cost: 0,
      roi: 0,
      hashtags: ['ProductAnnouncement', 'ComingSoon']
    },
    {
      id: 7,
      content: "Failed to publish: Network error occurred during posting. Content saved as draft for manual review and republishing. ⚠️ #TechnicalIssue",
      thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=300&fit=crop",
      platforms: ['twitter'],
      publishDate: '2024-08-31T18:20:00Z',
      campaign: 'Brand Awareness',
      status: 'failed',
      reach: 0,
      engagement: 0,
      clicks: 0,
      shares: 0,
      comments: 0,
      cost: 0,
      roi: 0,
      hashtags: ['TechnicalIssue']
    },
    {
      id: 8,
      content: "Industry insights: The latest trends in social media marketing for 2024. What strategies are working best? Share your thoughts! 💭 #SocialMediaMarketing #Trends2024",
      thumbnail: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=300&fit=crop",
      platforms: ['linkedin', 'twitter'],
      publishDate: '2024-08-30T11:15:00Z',
      campaign: 'Brand Awareness',
      status: 'published',
      reach: 41000,
      engagement: 1680,
      clicks: 520,
      shares: 156,
      comments: 89,
      cost: 180.00,
      roi: 22.4,
      hashtags: ['SocialMediaMarketing', 'Trends2024']
    }
  ];

  const [filteredPosts, setFilteredPosts] = useState(mockPosts);

  // Filter and sort posts
  useEffect(() => {
    let filtered = [...mockPosts];

    // Apply filters
    if (filters?.platform !== 'all') {
      filtered = filtered?.filter(post => post?.platforms?.includes(filters?.platform));
    }

    if (filters?.status !== 'all') {
      filtered = filtered?.filter(post => post?.status === filters?.status);
    }

    if (filters?.campaign !== 'all') {
      filtered = filtered?.filter(post => post?.campaign?.toLowerCase()?.includes(filters?.campaign));
    }

    if (filters?.engagement !== 'all') {
      filtered = filtered?.filter(post => {
        switch (filters?.engagement) {
          case 'high': return post?.engagement > 1000;
          case 'medium': return post?.engagement >= 100 && post?.engagement <= 1000;
          case 'low': return post?.engagement < 100;
          default: return true;
        }
      });
    }

    if (filters?.searchQuery) {
      const query = filters?.searchQuery?.toLowerCase();
      filtered = filtered?.filter(post => 
        post?.content?.toLowerCase()?.includes(query) ||
        post?.campaign?.toLowerCase()?.includes(query) ||
        (post?.hashtags && post?.hashtags?.some(tag => tag?.toLowerCase()?.includes(query)))
      );
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];
      
      if (sortConfig?.direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredPosts(filtered);
  }, [filters, sortConfig]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSavePreset = (name, filterData) => {
    const newPreset = {
      id: Date.now(),
      name,
      filters: filterData
    };
    setSavedPresets([...savedPresets, newPreset]);
  };

  const handleLoadPreset = (preset) => {
    setFilters(preset?.filters);
  };

  const handlePostSelect = (postId) => {
    setSelectedPosts(prev => 
      prev?.includes(postId) 
        ? prev?.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPosts?.length === filteredPosts?.length) {
      setSelectedPosts([]);
    } else {
      setSelectedPosts(filteredPosts?.map(post => post?.id));
    }
  };

  const handleSort = (config) => {
    setSortConfig(config);
  };

  const handlePostClick = (post) => {
    setSelectedPost(post);
    setShowDetailModal(true);
  };

  const handleBulkAction = (action) => {
    console.log(`Performing ${action} on ${selectedPosts?.length} posts`);
    // Implement bulk actions here
    setSelectedPosts([]);
  };

  const handleClearSelection = () => {
    setSelectedPosts([]);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Post History & Performance Analytics</h1>
              <p className="text-muted-foreground mt-1">
                Comprehensive post management with advanced analytics and bulk operations
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant={showCharts ? 'default' : 'outline'}
                onClick={() => setShowCharts(!showCharts)}
                iconName="BarChart3"
                iconSize={16}
              >
                {showCharts ? 'Hide Charts' : 'Show Charts'}
              </Button>
              
              <Button
                variant="outline"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                iconName={sidebarCollapsed ? 'ChevronRight' : 'ChevronLeft'}
                iconSize={16}
              >
                {sidebarCollapsed ? 'Show Filters' : 'Hide Filters'}
              </Button>

              <Button
                variant="default"
                iconName="RefreshCw"
                iconSize={16}
              >
                Refresh Data
              </Button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-border">
            <div className="flex items-center space-x-2">
              <Icon name="FileText" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {filteredPosts?.length} posts
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Eye" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {filteredPosts?.reduce((sum, post) => sum + post?.reach, 0)?.toLocaleString()} total reach
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Heart" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {filteredPosts?.reduce((sum, post) => sum + post?.engagement, 0)?.toLocaleString()} total engagement
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Last updated: {new Date()?.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="flex">
        {/* Filter Sidebar */}
        {!sidebarCollapsed && (
          <div className="w-80 flex-shrink-0">
            <FilterSidebar
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onSavePreset={handleSavePreset}
              savedPresets={savedPresets}
              onLoadPreset={handleLoadPreset}
            />
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 p-6 space-y-6">
          {/* Performance Charts */}
          {showCharts && (
            <PerformanceCharts 
              data={filteredPosts}
              timeRange={filters?.dateRange}
            />
          )}

          {/* Data Grid */}
          <PostDataGrid
            posts={filteredPosts}
            selectedPosts={selectedPosts}
            onPostSelect={handlePostSelect}
            onSelectAll={handleSelectAll}
            onSort={handleSort}
            sortConfig={sortConfig}
            onPostClick={handlePostClick}
            showCostData={filters?.showCostData}
            showROIMetrics={filters?.showROIMetrics}
          />
        </div>
      </div>
      {/* Bulk Actions Bar */}
      <BulkActionsBar
        selectedCount={selectedPosts?.length}
        onBulkAction={handleBulkAction}
        onClearSelection={handleClearSelection}
      />
      {/* Post Detail Modal */}
      <PostDetailModal
        post={selectedPost}
        isOpen={showDetailModal}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedPost(null);
        }}
      />
    </div>
  );
};

export default PostHistoryPerformanceAnalytics;