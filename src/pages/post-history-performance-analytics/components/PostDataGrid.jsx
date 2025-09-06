import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const PostDataGrid = ({ 
  posts, 
  selectedPosts, 
  onPostSelect, 
  onSelectAll, 
  onSort, 
  sortConfig, 
  onPostClick,
  showCostData,
  showROIMetrics 
}) => {
  const [hoveredPost, setHoveredPost] = useState(null);

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000)?.toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000)?.toFixed(1)}K`;
    return num?.toString();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(amount);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      published: { color: 'bg-success', text: 'Published' },
      scheduled: { color: 'bg-warning', text: 'Scheduled' },
      failed: { color: 'bg-error', text: 'Failed' },
      draft: { color: 'bg-muted', text: 'Draft' }
    };

    const config = statusConfig?.[status] || statusConfig?.draft;
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${config?.color}`}>
        {config?.text}
      </span>
    );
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

  const getPerformanceIndicator = (engagement, reach) => {
    const rate = reach > 0 ? (engagement / reach) * 100 : 0;
    if (rate > 5) return { color: 'text-success', icon: 'TrendingUp' };
    if (rate > 2) return { color: 'text-warning', icon: 'Minus' };
    return { color: 'text-error', icon: 'TrendingDown' };
  };

  const handleSort = (column) => {
    const direction = sortConfig?.key === column && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSort({ key: column, direction });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Checkbox
              checked={selectedPosts?.length === posts?.length && posts?.length > 0}
              onChange={onSelectAll}
              indeterminate={selectedPosts?.length > 0 && selectedPosts?.length < posts?.length}
            />
            <span className="text-sm font-medium text-foreground">
              {selectedPosts?.length > 0 ? `${selectedPosts?.length} selected` : `${posts?.length} posts`}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Filter" iconSize={16}>
              Advanced Filters
            </Button>
            <Button variant="ghost" size="sm" iconName="RefreshCw" iconSize={16}>
              Refresh
            </Button>
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="w-12 p-3"></th>
              <th className="text-left p-3 font-medium text-foreground">Content</th>
              <th className="text-left p-3 font-medium text-foreground">Platforms</th>
              <th 
                className="text-left p-3 font-medium text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => handleSort('publishDate')}
              >
                <div className="flex items-center space-x-1">
                  <span>Published</span>
                  <Icon name={getSortIcon('publishDate')} size={14} />
                </div>
              </th>
              <th 
                className="text-left p-3 font-medium text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => handleSort('reach')}
              >
                <div className="flex items-center space-x-1">
                  <span>Reach</span>
                  <Icon name={getSortIcon('reach')} size={14} />
                </div>
              </th>
              <th 
                className="text-left p-3 font-medium text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => handleSort('engagement')}
              >
                <div className="flex items-center space-x-1">
                  <span>Engagement</span>
                  <Icon name={getSortIcon('engagement')} size={14} />
                </div>
              </th>
              <th 
                className="text-left p-3 font-medium text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => handleSort('clicks')}
              >
                <div className="flex items-center space-x-1">
                  <span>Clicks</span>
                  <Icon name={getSortIcon('clicks')} size={14} />
                </div>
              </th>
              {showCostData && (
                <th className="text-left p-3 font-medium text-foreground">Cost</th>
              )}
              {showROIMetrics && (
                <th className="text-left p-3 font-medium text-foreground">ROI</th>
              )}
              <th className="text-left p-3 font-medium text-foreground">Status</th>
              <th className="w-12 p-3"></th>
            </tr>
          </thead>
          <tbody>
            {posts?.map((post) => {
              const isSelected = selectedPosts?.includes(post?.id);
              const isHovered = hoveredPost === post?.id;
              const performance = getPerformanceIndicator(post?.engagement, post?.reach);

              return (
                <tr
                  key={post?.id}
                  className={`border-b border-border hover:bg-muted/30 transition-colors cursor-pointer ${
                    isSelected ? 'bg-primary/10' : ''
                  }`}
                  onMouseEnter={() => setHoveredPost(post?.id)}
                  onMouseLeave={() => setHoveredPost(null)}
                  onClick={() => onPostClick(post)}
                >
                  <td className="p-3">
                    <Checkbox
                      checked={isSelected}
                      onChange={(e) => {
                        e?.stopPropagation();
                        onPostSelect(post?.id);
                      }}
                    />
                  </td>
                  <td className="p-3">
                    <div className="flex items-start space-x-3">
                      {post?.thumbnail && (
                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={post?.thumbnail}
                            alt="Post thumbnail"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground line-clamp-2">
                          {post?.content}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Campaign: {post?.campaign}
                        </p>
                        {post?.hashtags && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {post?.hashtags?.slice(0, 3)?.map((tag, index) => (
                              <span key={index} className="text-xs text-primary">
                                #{tag}
                              </span>
                            ))}
                            {post?.hashtags?.length > 3 && (
                              <span className="text-xs text-muted-foreground">
                                +{post?.hashtags?.length - 3} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center space-x-2">
                      {post?.platforms?.map((platform) => (
                        <div
                          key={platform}
                          className="w-6 h-6 rounded-full bg-muted flex items-center justify-center"
                          title={platform}
                        >
                          <Icon name={getPlatformIcon(platform)} size={14} />
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="text-sm text-foreground">
                      {new Date(post.publishDate)?.toLocaleDateString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(post.publishDate)?.toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="text-sm font-medium text-foreground">
                      {formatNumber(post?.reach)}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-foreground">
                        {formatNumber(post?.engagement)}
                      </span>
                      <Icon 
                        name={performance?.icon} 
                        size={14} 
                        className={performance?.color}
                      />
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="text-sm font-medium text-foreground">
                      {formatNumber(post?.clicks)}
                    </div>
                  </td>
                  {showCostData && (
                    <td className="p-3">
                      <div className="text-sm font-medium text-foreground">
                        {formatCurrency(post?.cost || 0)}
                      </div>
                    </td>
                  )}
                  {showROIMetrics && (
                    <td className="p-3">
                      <div className={`text-sm font-medium ${
                        post?.roi > 0 ? 'text-success' : 'text-error'
                      }`}>
                        {post?.roi > 0 ? '+' : ''}{post?.roi?.toFixed(1)}%
                      </div>
                    </td>
                  )}
                  <td className="p-3">
                    {getStatusBadge(post?.status)}
                  </td>
                  <td className="p-3">
                    {isHovered && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e?.stopPropagation();
                          // Handle more actions
                        }}
                      >
                        <Icon name="MoreVertical" size={16} />
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {posts?.length === 0 && (
        <div className="p-12 text-center">
          <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No posts found</h3>
          <p className="text-muted-foreground">
            Try adjusting your filters or search criteria to find posts.
          </p>
        </div>
      )}
    </div>
  );
};

export default PostDataGrid;