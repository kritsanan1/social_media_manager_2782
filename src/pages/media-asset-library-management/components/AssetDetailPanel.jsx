import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AssetDetailPanel = ({ asset, onClose, onUpdate, onOptimize }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAsset, setEditedAsset] = useState(asset || {});
  const [activeTab, setActiveTab] = useState('details');

  if (!asset) {
    return (
      <div className="w-full h-full bg-card border-l border-border flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <Icon name="Image" size={48} className="mx-auto mb-4 opacity-50" />
          <p>Select an asset to view details</p>
        </div>
      </div>
    );
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSave = () => {
    onUpdate(editedAsset);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedAsset(asset);
    setIsEditing(false);
  };

  const tabs = [
    { id: 'details', label: 'Details', icon: 'Info' },
    { id: 'usage', label: 'Usage', icon: 'BarChart3' },
    { id: 'optimize', label: 'Optimize', icon: 'Zap' },
    { id: 'versions', label: 'Versions', icon: 'GitBranch' }
  ];

  return (
    <div className="w-full h-full bg-card border-l border-border flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Asset Details</h3>
        <div className="flex items-center space-x-2">
          {isEditing ? (
            <>
              <Button variant="ghost" size="sm" onClick={handleCancel}>
                Cancel
              </Button>
              <Button variant="default" size="sm" onClick={handleSave}>
                Save
              </Button>
            </>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
              <Icon name="Edit2" size={14} className="mr-2" />
              Edit
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={16} />
          </Button>
        </div>
      </div>
      {/* Preview */}
      <div className="p-4 border-b border-border">
        <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-3">
          {asset?.type?.startsWith('image/') ? (
            <Image
              src={asset?.url}
              alt={asset?.name}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Icon name="File" size={64} className="text-muted-foreground" />
            </div>
          )}
        </div>
        
        {isEditing ? (
          <Input
            value={editedAsset?.name}
            onChange={(e) => setEditedAsset({...editedAsset, name: e?.target?.value})}
            className="font-medium"
          />
        ) : (
          <h4 className="font-medium text-foreground">{asset?.name}</h4>
        )}
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border">
        {tabs?.map(tab => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center px-4 py-2 text-sm font-medium transition-micro ${
              activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={14} className="mr-2" />
            {tab?.label}
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'details' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">File Type</label>
                <p className="text-sm text-foreground mt-1">{asset?.type}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">File Size</label>
                <p className="text-sm text-foreground mt-1">{formatFileSize(asset?.size)}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Dimensions</label>
                <p className="text-sm text-foreground mt-1">{asset?.dimensions}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Color Space</label>
                <p className="text-sm text-foreground mt-1">{asset?.colorSpace || 'sRGB'}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Description</label>
              {isEditing ? (
                <textarea
                  value={editedAsset?.description || ''}
                  onChange={(e) => setEditedAsset({...editedAsset, description: e?.target?.value})}
                  className="w-full mt-1 p-2 text-sm border border-border rounded-md bg-background"
                  rows={3}
                  placeholder="Add a description..."
                />
              ) : (
                <p className="text-sm text-foreground mt-1">
                  {asset?.description || 'No description available'}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Tags</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {asset?.tags?.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full"
                  >
                    {tag}
                    {isEditing && (
                      <button className="ml-1 hover:text-foreground">
                        <Icon name="X" size={10} />
                      </button>
                    )}
                  </span>
                ))}
                {isEditing && (
                  <button className="inline-flex items-center px-2 py-1 text-xs text-primary hover:bg-primary/10 rounded-full">
                    <Icon name="Plus" size={10} className="mr-1" />
                    Add Tag
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Platform Compatibility</label>
              <div className="flex space-x-2 mt-2">
                {asset?.platforms?.map(platform => (
                  <div
                    key={platform}
                    className="flex items-center px-3 py-1 bg-success/10 text-success text-sm rounded-full"
                  >
                    <Icon 
                      name={platform === 'twitter' ? 'Twitter' : platform === 'facebook' ? 'Facebook' : 'Linkedin'} 
                      size={14} 
                      className="mr-2" 
                    />
                    {platform}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="text-muted-foreground">Created</label>
                  <p className="text-foreground mt-1">{formatDate(asset?.dateAdded)}</p>
                </div>
                <div>
                  <label className="text-muted-foreground">Modified</label>
                  <p className="text-foreground mt-1">{formatDate(asset?.dateModified)}</p>
                </div>
                <div>
                  <label className="text-muted-foreground">Created By</label>
                  <p className="text-foreground mt-1">{asset?.createdBy}</p>
                </div>
                <div>
                  <label className="text-muted-foreground">File Path</label>
                  <p className="text-foreground mt-1 font-mono text-xs">{asset?.path}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'usage' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-foreground">{asset?.usageCount}</div>
                <div className="text-sm text-muted-foreground">Total Uses</div>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-foreground">{asset?.campaigns?.length || 0}</div>
                <div className="text-sm text-muted-foreground">Campaigns</div>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-foreground">{asset?.platforms?.length || 0}</div>
                <div className="text-sm text-muted-foreground">Platforms</div>
              </div>
            </div>

            <div>
              <h5 className="font-medium text-foreground mb-3">Recent Usage</h5>
              <div className="space-y-2">
                {asset?.recentUsage?.map((usage, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <div className="font-medium text-foreground">{usage?.campaign}</div>
                      <div className="text-sm text-muted-foreground">{usage?.platform}</div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {formatDate(usage?.date)}
                    </div>
                  </div>
                )) || (
                  <p className="text-muted-foreground text-sm">No recent usage data available</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'optimize' && (
          <div className="space-y-4">
            <div>
              <h5 className="font-medium text-foreground mb-3">Platform Optimization</h5>
              <div className="space-y-3">
                {['Twitter', 'Facebook', 'LinkedIn', 'Instagram']?.map(platform => (
                  <div key={platform} className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div className="flex items-center">
                      <Icon name={platform === 'Twitter' ? 'Twitter' : platform === 'Facebook' ? 'Facebook' : 'Linkedin'} size={20} className="mr-3" />
                      <div>
                        <div className="font-medium text-foreground">{platform}</div>
                        <div className="text-sm text-muted-foreground">
                          Recommended: {platform === 'Twitter' ? '1200x675' : '1200x630'}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => onOptimize(platform)}>
                      Optimize
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h5 className="font-medium text-foreground mb-3">Compression Options</h5>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <div className="font-medium text-foreground">Web Optimized</div>
                    <div className="text-sm text-muted-foreground">Reduce file size for web use</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Compress
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <div className="font-medium text-foreground">Format Conversion</div>
                    <div className="text-sm text-muted-foreground">Convert to WebP, AVIF, or other formats</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Convert
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'versions' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h5 className="font-medium text-foreground">Version History</h5>
              <Button variant="outline" size="sm">
                <Icon name="Upload" size={14} className="mr-2" />
                New Version
              </Button>
            </div>
            
            <div className="space-y-2">
              {asset?.versions?.map((version, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-muted rounded mr-3 overflow-hidden">
                      <Image
                        src={version?.thumbnail}
                        alt={`Version ${version?.number}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">
                        Version {version?.number}
                        {index === 0 && (
                          <span className="ml-2 px-2 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {formatDate(version?.date)} • {version?.createdBy}
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="sm">
                      <Icon name="Eye" size={14} />
                    </Button>
                    {index !== 0 && (
                      <Button variant="ghost" size="sm">
                        <Icon name="RotateCcw" size={14} />
                      </Button>
                    )}
                  </div>
                </div>
              )) || (
                <p className="text-muted-foreground text-sm">No version history available</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssetDetailPanel;