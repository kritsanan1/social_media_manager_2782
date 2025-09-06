import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import TaxonomySidebar from './components/TaxonomySidebar';
import MediaGrid from './components/MediaGrid';
import AssetDetailPanel from './components/AssetDetailPanel';
import BulkUploadModal from './components/BulkUploadModal';
import SearchFilters from './components/SearchFilters';

const MediaAssetLibraryManagement = () => {
  const [selectedFolder, setSelectedFolder] = useState('root');
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [gridSize, setGridSize] = useState(200);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    fileTypes: [],
    platforms: [],
    dateRange: { start: '', end: '' },
    sizeRange: { min: '', max: '' },
    dimensions: { width: '', height: '' },
    tags: [],
    usage: '',
    folder: ''
  });

  // Mock data for folders
  const folders = [
    {
      id: 'root',
      name: 'All Assets',
      icon: 'FolderOpen',
      count: 1247,
      children: [
        {
          id: 'campaigns',
          name: 'Campaigns',
          icon: 'Folder',
          count: 456,
          children: [
            { id: 'q1-2025', name: 'Q1 2025', icon: 'Folder', count: 123 },
            { id: 'holiday-2024', name: 'Holiday 2024', icon: 'Folder', count: 89 }
          ]
        },
        { id: 'brand-assets', name: 'Brand Assets', icon: 'Folder', count: 234 },
        { id: 'stock-photos', name: 'Stock Photos', icon: 'Folder', count: 345 },
        { id: 'videos', name: 'Videos', icon: 'Folder', count: 78 },
        { id: 'templates', name: 'Templates', icon: 'Folder', count: 134 }
      ]
    }
  ];

  // Mock data for tags
  const tags = [
    { id: 'marketing', name: 'marketing', count: 89 },
    { id: 'campaign', name: 'campaign', count: 67 },
    { id: 'brand', name: 'brand', count: 45 },
    { id: 'product', name: 'product', count: 78 },
    { id: 'event', name: 'event', count: 34 },
    { id: 'announcement', name: 'announcement', count: 23 },
    { id: 'social', name: 'social', count: 56 },
    { id: 'promo', name: 'promo', count: 41 }
  ];

  // Mock data for smart collections
  const smartCollections = [
    {
      id: 'recent',
      name: 'Recently Added',
      description: 'Assets added in the last 7 days',
      icon: 'Clock',
      count: 23
    },
    {
      id: 'popular',
      name: 'Most Used',
      description: 'Assets with highest usage count',
      icon: 'TrendingUp',
      count: 45
    },
    {
      id: 'unused',
      name: 'Unused Assets',
      description: 'Assets never used in campaigns',
      icon: 'Archive',
      count: 67
    },
    {
      id: 'large-files',
      name: 'Large Files',
      description: 'Assets over 10MB',
      icon: 'HardDrive',
      count: 34
    },
    {
      id: 'needs-optimization',
      name: 'Needs Optimization',
      description: 'Assets that could be optimized',
      icon: 'Zap',
      count: 28
    }
  ];

  // Mock data for assets
  const mockAssets = [
    {
      id: '1',
      name: 'Summer Campaign Hero Image.jpg',
      type: 'image/jpeg',
      size: 2456789,
      dimensions: '1920x1080',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop',
      platforms: ['twitter', 'facebook', 'linkedin'],
      usageCount: 15,
      dateAdded: '2025-01-02T10:30:00Z',
      dateModified: '2025-01-05T14:20:00Z',
      createdBy: 'Sarah Johnson',
      path: '/campaigns/summer-2025/hero-image.jpg',
      tags: ['campaign', 'summer', 'hero', 'marketing'],
      description: 'Main hero image for summer campaign featuring beach scene with vibrant colors',
      colorSpace: 'sRGB',
      campaigns: ['Summer Launch 2025', 'Beach Collection'],
      recentUsage: [
        { campaign: 'Summer Launch 2025', platform: 'Facebook', date: '2025-01-05T09:15:00Z' },
        { campaign: 'Beach Collection', platform: 'Twitter', date: '2025-01-04T16:30:00Z' }
      ],
      versions: [
        {
          number: 2,
          date: '2025-01-05T14:20:00Z',
          createdBy: 'Sarah Johnson',
          thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop'
        },
        {
          number: 1,
          date: '2025-01-02T10:30:00Z',
          createdBy: 'Mike Chen',
          thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop&brightness=0.8'
        }
      ]
    },
    {
      id: '2',
      name: 'Product Launch Video.mp4',
      type: 'video/mp4',
      size: 45678901,
      dimensions: '1920x1080',
      thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
      url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&h=1080&fit=crop',
      platforms: ['facebook', 'linkedin'],
      usageCount: 8,
      dateAdded: '2025-01-01T08:45:00Z',
      dateModified: '2025-01-03T11:10:00Z',
      createdBy: 'Alex Rodriguez',
      path: '/campaigns/product-launch/main-video.mp4',
      tags: ['product', 'launch', 'video', 'announcement'],
      description: 'Product launch announcement video with animated graphics and voiceover',
      colorSpace: 'Rec. 709',
      campaigns: ['Product Launch Q1'],
      recentUsage: [
        { campaign: 'Product Launch Q1', platform: 'LinkedIn', date: '2025-01-03T11:10:00Z' }
      ],
      versions: [
        {
          number: 1,
          date: '2025-01-01T08:45:00Z',
          createdBy: 'Alex Rodriguez',
          thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=150&fit=crop'
        }
      ]
    },
    {
      id: '3',
      name: 'Brand Logo Variations.png',
      type: 'image/png',
      size: 1234567,
      dimensions: '2000x2000',
      thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      url: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=2000&h=2000&fit=crop',
      platforms: ['twitter', 'facebook', 'linkedin'],
      usageCount: 32,
      dateAdded: '2024-12-15T14:20:00Z',
      dateModified: '2024-12-20T09:30:00Z',
      createdBy: 'Design Team',
      path: '/brand-assets/logos/variations.png',
      tags: ['brand', 'logo', 'identity', 'official'],
      description: 'Official brand logo with multiple color variations and formats',
      colorSpace: 'sRGB',
      campaigns: ['Brand Refresh', 'Holiday Campaign', 'Product Launch Q1'],
      recentUsage: [
        { campaign: 'Brand Refresh', platform: 'Twitter', date: '2024-12-20T09:30:00Z' },
        { campaign: 'Holiday Campaign', platform: 'Facebook', date: '2024-12-18T15:45:00Z' }
      ],
      versions: [
        {
          number: 3,
          date: '2024-12-20T09:30:00Z',
          createdBy: 'Design Team',
          thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=150&fit=crop'
        }
      ]
    },
    {
      id: '4',
      name: 'Social Media Template.psd',
      type: 'image/psd',
      size: 8901234,
      dimensions: '1080x1080',
      thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=300&fit=crop',
      url: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1080&h=1080&fit=crop',
      platforms: ['twitter', 'facebook'],
      usageCount: 5,
      dateAdded: '2024-12-28T16:15:00Z',
      dateModified: '2025-01-02T12:45:00Z',
      createdBy: 'Emma Wilson',
      path: '/templates/social/instagram-post.psd',
      tags: ['template', 'social', 'instagram', 'design'],
      description: 'Editable social media post template with brand elements',
      colorSpace: 'sRGB',
      campaigns: ['Social Templates'],
      recentUsage: [
        { campaign: 'Social Templates', platform: 'Facebook', date: '2025-01-02T12:45:00Z' }
      ],
      versions: [
        {
          number: 1,
          date: '2024-12-28T16:15:00Z',
          createdBy: 'Emma Wilson',
          thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=200&h=150&fit=crop'
        }
      ]
    },
    {
      id: '5',
      name: 'Event Photography Collection.jpg',
      type: 'image/jpeg',
      size: 3456789,
      dimensions: '2400x1600',
      thumbnail: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop',
      url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=2400&h=1600&fit=crop',
      platforms: ['linkedin'],
      usageCount: 12,
      dateAdded: '2024-12-20T11:30:00Z',
      dateModified: '2024-12-22T14:15:00Z',
      createdBy: 'Photography Team',
      path: '/events/conference-2024/main-hall.jpg',
      tags: ['event', 'conference', 'photography', 'professional'],
      description: 'Professional event photography from annual conference',
      colorSpace: 'sRGB',
      campaigns: ['Conference 2024', 'Event Highlights'],
      recentUsage: [
        { campaign: 'Conference 2024', platform: 'LinkedIn', date: '2024-12-22T14:15:00Z' }
      ],
      versions: [
        {
          number: 1,
          date: '2024-12-20T11:30:00Z',
          createdBy: 'Photography Team',
          thumbnail: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=200&h=150&fit=crop'
        }
      ]
    },
    {
      id: '6',
      name: 'Infographic Data Visualization.svg',
      type: 'image/svg+xml',
      size: 567890,
      dimensions: '800x1200',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=1200&fit=crop',
      platforms: ['twitter', 'linkedin'],
      usageCount: 7,
      dateAdded: '2024-12-18T09:20:00Z',
      dateModified: '2024-12-19T13:40:00Z',
      createdBy: 'Data Team',
      path: '/infographics/q4-results.svg',
      tags: ['infographic', 'data', 'visualization', 'results'],
      description: 'Q4 results infographic with charts and key metrics',
      colorSpace: 'sRGB',
      campaigns: ['Q4 Results', 'Data Insights'],
      recentUsage: [
        { campaign: 'Q4 Results', platform: 'LinkedIn', date: '2024-12-19T13:40:00Z' }
      ],
      versions: [
        {
          number: 2,
          date: '2024-12-19T13:40:00Z',
          createdBy: 'Data Team',
          thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=150&fit=crop'
        }
      ]
    }
  ];

  const [assets, setAssets] = useState(mockAssets);
  const [filteredAssets, setFilteredAssets] = useState(mockAssets);

  // Filter assets based on search and filters
  useEffect(() => {
    let filtered = [...assets];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(asset =>
        asset?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        asset?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        asset?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    // Apply advanced filters
    if (filters?.fileTypes?.length > 0) {
      filtered = filtered?.filter(asset => filters?.fileTypes?.includes(asset?.type));
    }

    if (filters?.platforms?.length > 0) {
      filtered = filtered?.filter(asset =>
        filters?.platforms?.some(platform => asset?.platforms?.includes(platform))
      );
    }

    if (filters?.tags?.length > 0) {
      filtered = filtered?.filter(asset =>
        filters?.tags?.some(tag => asset?.tags?.includes(tag))
      );
    }

    if (filters?.usage) {
      filtered = filtered?.filter(asset => {
        switch (filters?.usage) {
          case 'unused': return asset?.usageCount === 0;
          case 'low': return asset?.usageCount >= 1 && asset?.usageCount <= 5;
          case 'medium': return asset?.usageCount >= 6 && asset?.usageCount <= 20;
          case 'high': return asset?.usageCount > 20;
          default: return true;
        }
      });
    }

    setFilteredAssets(filtered);
  }, [assets, searchQuery, filters]);

  const handleAssetSelect = (assetId) => {
    setSelectedAssets(prev => {
      if (prev?.includes(assetId)) {
        return prev?.filter(id => id !== assetId);
      } else {
        return [...prev, assetId];
      }
    });
  };

  const handleAssetDoubleClick = (asset) => {
    setSelectedAsset(asset);
  };

  const handleBulkSelect = (assetIds) => {
    setSelectedAssets(assetIds);
  };

  const handleTagToggle = (tagId) => {
    setSelectedTags(prev => {
      if (prev?.includes(tagId)) {
        return prev?.filter(id => id !== tagId);
      } else {
        return [...prev, tagId];
      }
    });
  };

  const handleSmartCollectionSelect = (collectionId) => {
    // Filter assets based on smart collection logic
    let filtered = [...assets];
    
    switch (collectionId) {
      case 'recent':
        const sevenDaysAgo = new Date();
        sevenDaysAgo?.setDate(sevenDaysAgo?.getDate() - 7);
        filtered = filtered?.filter(asset => new Date(asset.dateAdded) > sevenDaysAgo);
        break;
      case 'popular':
        filtered = filtered?.filter(asset => asset?.usageCount > 10)?.sort((a, b) => b?.usageCount - a?.usageCount);
        break;
      case 'unused':
        filtered = filtered?.filter(asset => asset?.usageCount === 0);
        break;
      case 'large-files':
        filtered = filtered?.filter(asset => asset?.size > 10 * 1024 * 1024); // 10MB
        break;
      case 'needs-optimization':
        filtered = filtered?.filter(asset => asset?.size > 5 * 1024 * 1024 && asset?.type?.startsWith('image/'));
        break;
      default:
        break;
    }
    
    setFilteredAssets(filtered);
  };

  const handleUpload = (uploadedFiles) => {
    const newAssets = uploadedFiles?.map(fileData => ({
      id: fileData?.id,
      name: fileData?.name,
      type: fileData?.type,
      size: fileData?.size,
      dimensions: '1920x1080', // Mock dimensions
      thumbnail: fileData?.preview || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      url: fileData?.preview || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop',
      platforms: ['twitter', 'facebook', 'linkedin'],
      usageCount: 0,
      dateAdded: new Date()?.toISOString(),
      dateModified: new Date()?.toISOString(),
      createdBy: 'Current User',
      path: `/uploads/${fileData?.name}`,
      tags: fileData?.tags || [],
      description: '',
      colorSpace: 'sRGB',
      campaigns: [],
      recentUsage: [],
      versions: []
    }));

    setAssets(prev => [...newAssets, ...prev]);
  };

  const handleAssetUpdate = (updatedAsset) => {
    setAssets(prev => prev?.map(asset => 
      asset?.id === updatedAsset?.id ? updatedAsset : asset
    ));
    setSelectedAsset(updatedAsset);
  };

  const handleOptimize = (platform) => {
    console.log(`Optimizing asset for ${platform}`);
    // Implement optimization logic
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Media Asset Library</h1>
            <p className="text-muted-foreground mt-1">
              Manage and organize your digital assets for multi-platform distribution
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsFiltersVisible(!isFiltersVisible)}
            >
              <Icon name="Filter" size={16} className="mr-2" />
              Filters
            </Button>
            <Button onClick={() => setIsUploadModalOpen(true)}>
              <Icon name="Upload" size={16} className="mr-2" />
              Upload Assets
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-4 flex items-center space-x-4">
          <div className="flex-1 max-w-md">
            <Input
              type="search"
              placeholder="Search assets by name, tags, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="icon"
              onClick={() => setViewMode('grid')}
            >
              <Icon name="Grid3X3" size={16} />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="icon"
              onClick={() => setViewMode('list')}
            >
              <Icon name="List" size={16} />
            </Button>
            {viewMode === 'grid' && (
              <div className="flex items-center space-x-2 ml-4">
                <Icon name="Minus" size={14} className="text-muted-foreground" />
                <input
                  type="range"
                  min="150"
                  max="300"
                  value={gridSize}
                  onChange={(e) => setGridSize(parseInt(e?.target?.value))}
                  className="w-20"
                />
                <Icon name="Plus" size={14} className="text-muted-foreground" />
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Search Filters */}
      {isFiltersVisible && (
        <div className="px-6 py-4 bg-background">
          <SearchFilters
            filters={filters}
            onFiltersChange={setFilters}
            onClearFilters={() => setFilters({
              search: '',
              fileTypes: [],
              platforms: [],
              dateRange: { start: '', end: '' },
              sizeRange: { min: '', max: '' },
              dimensions: { width: '', height: '' },
              tags: [],
              usage: '',
              folder: ''
            })}
            isVisible={isFiltersVisible}
            onToggleVisibility={() => setIsFiltersVisible(!isFiltersVisible)}
          />
        </div>
      )}
      {/* Main Content */}
      <div className="flex h-[calc(100vh-200px)]">
        {/* Taxonomy Sidebar - 20% */}
        <div className="w-1/5 min-w-[250px]">
          <TaxonomySidebar
            folders={folders}
            tags={tags}
            smartCollections={smartCollections}
            selectedFolder={selectedFolder}
            selectedTags={selectedTags}
            onFolderSelect={setSelectedFolder}
            onTagToggle={handleTagToggle}
            onSmartCollectionSelect={handleSmartCollectionSelect}
          />
        </div>

        {/* Media Grid - 60% or 80% if no detail panel */}
        <div className={selectedAsset ? "w-3/5" : "w-4/5"}>
          <MediaGrid
            assets={filteredAssets}
            viewMode={viewMode}
            selectedAssets={selectedAssets}
            onAssetSelect={handleAssetSelect}
            onAssetDoubleClick={handleAssetDoubleClick}
            onBulkSelect={handleBulkSelect}
            gridSize={gridSize}
          />
        </div>

        {/* Asset Detail Panel - 20% */}
        {selectedAsset && (
          <div className="w-1/5 min-w-[300px]">
            <AssetDetailPanel
              asset={selectedAsset}
              onClose={() => setSelectedAsset(null)}
              onUpdate={handleAssetUpdate}
              onOptimize={handleOptimize}
            />
          </div>
        )}
      </div>
      {/* Bulk Upload Modal */}
      <BulkUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUpload}
      />
    </div>
  );
};

export default MediaAssetLibraryManagement;