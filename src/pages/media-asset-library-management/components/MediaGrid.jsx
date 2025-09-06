import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MediaGrid = ({ 
  assets, 
  viewMode, 
  selectedAssets, 
  onAssetSelect, 
  onAssetDoubleClick,
  onBulkSelect,
  gridSize 
}) => {
  const [sortBy, setSortBy] = useState('dateAdded');
  const [sortOrder, setSortOrder] = useState('desc');

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getFileTypeIcon = (type) => {
    if (type?.startsWith('image/')) return 'Image';
    if (type?.startsWith('video/')) return 'Video';
    if (type?.startsWith('audio/')) return 'Music';
    return 'File';
  };

  const getPlatformCompatibilityColor = (platforms) => {
    if (platforms?.length >= 3) return 'text-success';
    if (platforms?.length >= 2) return 'text-warning';
    return 'text-error';
  };

  const renderGridView = () => (
    <div 
      className="grid gap-4 p-4"
      style={{
        gridTemplateColumns: `repeat(auto-fill, minmax(${gridSize}px, 1fr))`
      }}
    >
      {assets?.map(asset => (
        <div
          key={asset?.id}
          className={`group relative bg-card border border-border rounded-lg overflow-hidden cursor-pointer transition-micro hover:elevation-2 ${
            selectedAssets?.includes(asset?.id) ? 'ring-2 ring-primary' : ''
          }`}
          onClick={() => onAssetSelect(asset?.id)}
          onDoubleClick={() => onAssetDoubleClick(asset)}
        >
          {/* Thumbnail */}
          <div className="aspect-square bg-muted relative overflow-hidden">
            {asset?.type?.startsWith('image/') ? (
              <Image
                src={asset?.thumbnail}
                alt={asset?.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Icon 
                  name={getFileTypeIcon(asset?.type)} 
                  size={48} 
                  className="text-muted-foreground" 
                />
              </div>
            )}
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-micro">
              <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-micro">
                <div className={`w-4 h-4 rounded border-2 border-white ${
                  selectedAssets?.includes(asset?.id) ? 'bg-primary' : 'bg-transparent'
                }`}>
                  {selectedAssets?.includes(asset?.id) && (
                    <Icon name="Check" size={12} color="white" className="absolute inset-0" />
                  )}
                </div>
              </div>
              
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-micro">
                <div className="flex space-x-1">
                  {asset?.platforms?.map(platform => (
                    <div
                      key={platform}
                      className="w-5 h-5 bg-black/50 rounded flex items-center justify-center"
                      title={`Compatible with ${platform}`}
                    >
                      <Icon 
                        name={platform === 'twitter' ? 'Twitter' : platform === 'facebook' ? 'Facebook' : 'Linkedin'} 
                        size={12} 
                        color="white" 
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Metadata */}
          <div className="p-3">
            <div className="text-sm font-medium text-foreground truncate mb-1">
              {asset?.name}
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{formatFileSize(asset?.size)}</span>
              <span className={getPlatformCompatibilityColor(asset?.platforms)}>
                {asset?.platforms?.length} platforms
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
              <span>{asset?.dimensions}</span>
              <span>Used {asset?.usageCount}x</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderListView = () => (
    <div className="p-4">
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-12 gap-4 p-3 bg-muted text-sm font-medium text-muted-foreground border-b border-border">
          <div className="col-span-1">
            <input
              type="checkbox"
              onChange={(e) => onBulkSelect(e?.target?.checked ? assets?.map(a => a?.id) : [])}
              className="rounded"
            />
          </div>
          <div className="col-span-4">Name</div>
          <div className="col-span-1">Type</div>
          <div className="col-span-1">Size</div>
          <div className="col-span-1">Dimensions</div>
          <div className="col-span-2">Platforms</div>
          <div className="col-span-1">Usage</div>
          <div className="col-span-1">Date</div>
        </div>

        {/* Rows */}
        {assets?.map(asset => (
          <div
            key={asset?.id}
            className={`grid grid-cols-12 gap-4 p-3 text-sm hover:bg-muted/50 cursor-pointer transition-micro ${
              selectedAssets?.includes(asset?.id) ? 'bg-primary/10' : ''
            }`}
            onClick={() => onAssetSelect(asset?.id)}
            onDoubleClick={() => onAssetDoubleClick(asset)}
          >
            <div className="col-span-1">
              <input
                type="checkbox"
                checked={selectedAssets?.includes(asset?.id)}
                onChange={() => onAssetSelect(asset?.id)}
                className="rounded"
              />
            </div>
            <div className="col-span-4 flex items-center">
              <div className="w-8 h-8 bg-muted rounded mr-3 overflow-hidden">
                {asset?.type?.startsWith('image/') ? (
                  <Image
                    src={asset?.thumbnail}
                    alt={asset?.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Icon name={getFileTypeIcon(asset?.type)} size={16} />
                  </div>
                )}
              </div>
              <span className="font-medium text-foreground truncate">{asset?.name}</span>
            </div>
            <div className="col-span-1 text-muted-foreground">
              {asset?.type?.split('/')?.[1]?.toUpperCase()}
            </div>
            <div className="col-span-1 text-muted-foreground">
              {formatFileSize(asset?.size)}
            </div>
            <div className="col-span-1 text-muted-foreground">
              {asset?.dimensions}
            </div>
            <div className="col-span-2">
              <div className="flex space-x-1">
                {asset?.platforms?.map(platform => (
                  <div
                    key={platform}
                    className="w-5 h-5 bg-muted rounded flex items-center justify-center"
                    title={`Compatible with ${platform}`}
                  >
                    <Icon 
                      name={platform === 'twitter' ? 'Twitter' : platform === 'facebook' ? 'Facebook' : 'Linkedin'} 
                      size={12} 
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-1 text-muted-foreground">
              {asset?.usageCount}x
            </div>
            <div className="col-span-1 text-muted-foreground">
              {formatDate(asset?.dateAdded)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">
            {assets?.length} assets • {selectedAssets?.length} selected
          </span>
          {selectedAssets?.length > 0 && (
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Icon name="Download" size={14} className="mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm">
                <Icon name="Tag" size={14} className="mr-2" />
                Tag
              </Button>
              <Button variant="outline" size="sm">
                <Icon name="Move" size={14} className="mr-2" />
                Move
              </Button>
              <Button variant="destructive" size="sm">
                <Icon name="Trash2" size={14} className="mr-2" />
                Delete
              </Button>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="text-sm border border-border rounded px-2 py-1 bg-background"
          >
            <option value="dateAdded">Date Added</option>
            <option value="name">Name</option>
            <option value="size">Size</option>
            <option value="usage">Usage</option>
          </select>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            <Icon name={sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown'} size={16} />
          </Button>
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {viewMode === 'grid' ? renderGridView() : renderListView()}
      </div>
    </div>
  );
};

export default MediaGrid;