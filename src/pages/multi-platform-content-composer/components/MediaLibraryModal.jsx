import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Image from '../../../components/AppImage';

const MediaLibraryModal = ({ isOpen, onClose, onSelectMedia, selectedFiles = [] }) => {
  const [activeTab, setActiveTab] = useState('upload');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  // Mock media library data
  const mediaLibrary = [
    {
      id: 1,
      name: 'team-meeting.jpg',
      type: 'image',
      size: '2.4 MB',
      dimensions: '1920x1080',
      url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400',
      uploadDate: '2025-01-05',
      tags: ['team', 'meeting', 'office'],
      optimized: true
    },
    {
      id: 2,
      name: 'product-launch.mp4',
      type: 'video',
      size: '15.2 MB',
      dimensions: '1920x1080',
      url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400',
      uploadDate: '2025-01-04',
      tags: ['product', 'launch', 'marketing'],
      optimized: true
    },
    {
      id: 3,
      name: 'company-logo.png',
      type: 'image',
      size: '156 KB',
      dimensions: '512x512',
      url: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=400',
      uploadDate: '2025-01-03',
      tags: ['logo', 'brand', 'identity'],
      optimized: true
    },
    {
      id: 4,
      name: 'office-culture.jpg',
      type: 'image',
      size: '3.1 MB',
      dimensions: '1920x1280',
      url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
      uploadDate: '2025-01-02',
      tags: ['office', 'culture', 'workspace'],
      optimized: false
    },
    {
      id: 5,
      name: 'infographic.svg',
      type: 'image',
      size: '89 KB',
      dimensions: '800x1200',
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
      uploadDate: '2025-01-01',
      tags: ['infographic', 'data', 'visualization'],
      optimized: true
    },
    {
      id: 6,
      name: 'customer-testimonial.mp4',
      type: 'video',
      size: '8.7 MB',
      dimensions: '1080x1920',
      url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      uploadDate: '2024-12-30',
      tags: ['testimonial', 'customer', 'review'],
      optimized: true
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Media' },
    { value: 'image', label: 'Images' },
    { value: 'video', label: 'Videos' },
    { value: 'document', label: 'Documents' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'name', label: 'Name A-Z' },
    { value: 'size', label: 'File Size' }
  ];

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === 'dragenter' || e?.type === 'dragover') {
      setDragActive(true);
    } else if (e?.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e?.dataTransfer?.files);
    handleFileUpload(files);
  };

  const handleFileUpload = (files) => {
    files?.forEach((file, index) => {
      const fileId = `upload-${Date.now()}-${index}`;
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
      
      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const currentProgress = prev?.[fileId] || 0;
          if (currentProgress >= 100) {
            clearInterval(interval);
            return prev;
          }
          return { ...prev, [fileId]: currentProgress + 10 };
        });
      }, 200);
    });
  };

  const filteredMedia = mediaLibrary?.filter(item => {
    const matchesSearch = item?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         item?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()));
    const matchesType = filterType === 'all' || item?.type === filterType;
    return matchesSearch && matchesType;
  });

  const sortedMedia = [...filteredMedia]?.sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.uploadDate) - new Date(a.uploadDate);
      case 'oldest':
        return new Date(a.uploadDate) - new Date(b.uploadDate);
      case 'name':
        return a?.name?.localeCompare(b?.name);
      case 'size':
        return parseFloat(b?.size) - parseFloat(a?.size);
      default:
        return 0;
    }
  });

  const isSelected = (mediaId) => selectedFiles?.some(file => file?.id === mediaId);

  const handleMediaSelect = (media) => {
    if (isSelected(media?.id)) {
      onSelectMedia(selectedFiles?.filter(file => file?.id !== media?.id));
    } else {
      onSelectMedia([...selectedFiles, media]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden elevation-3">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Media Library</h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {selectedFiles?.length} selected
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              iconName="X"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-micro ${
              activeTab === 'upload' ?'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Upload New
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-micro ${
              activeTab === 'library' ?'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Media Library
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'upload' ? (
            <div className="p-6">
              {/* Upload Area */}
              <div
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-micro ${
                  dragActive
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Upload" size={24} className="text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Drop files here or click to upload
                </h3>
                <p className="text-muted-foreground mb-4">
                  Support for images, videos, and documents up to 50MB
                </p>
                <Button
                  variant="outline"
                  onClick={() => fileInputRef?.current?.click()}
                  iconName="FolderOpen"
                  iconPosition="left"
                >
                  Choose Files
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*,.pdf,.doc,.docx"
                  onChange={(e) => handleFileUpload(Array.from(e?.target?.files))}
                  className="hidden"
                />
              </div>

              {/* Upload Progress */}
              {Object.keys(uploadProgress)?.length > 0 && (
                <div className="mt-6 space-y-3">
                  <h4 className="font-medium text-foreground">Uploading Files</h4>
                  {Object.entries(uploadProgress)?.map(([fileId, progress]) => (
                    <div key={fileId} className="flex items-center space-x-3">
                      <Icon name="File" size={16} className="text-muted-foreground" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-foreground">Uploading...</span>
                          <span className="text-sm text-muted-foreground">{progress}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Upload Guidelines */}
              <div className="mt-8 p-4 bg-muted rounded-lg">
                <h4 className="font-medium text-foreground mb-2">Upload Guidelines</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Images: JPG, PNG, GIF, SVG (max 10MB)</li>
                  <li>• Videos: MP4, MOV, AVI (max 50MB)</li>
                  <li>• Documents: PDF, DOC, DOCX (max 25MB)</li>
                  <li>• Files are automatically optimized for social platforms</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="flex flex-col h-full">
              {/* Filters */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center space-x-4">
                  <Input
                    type="search"
                    placeholder="Search media..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="w-64"
                  />
                  <Select
                    options={filterOptions}
                    value={filterType}
                    onChange={setFilterType}
                    className="w-32"
                  />
                  <Select
                    options={sortOptions}
                    value={sortBy}
                    onChange={setSortBy}
                    className="w-32"
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  {sortedMedia?.length} items
                </div>
              </div>

              {/* Media Grid */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {sortedMedia?.map((media) => (
                    <div
                      key={media?.id}
                      className={`relative group cursor-pointer border-2 rounded-lg overflow-hidden transition-micro hover-lift ${
                        isSelected(media?.id)
                          ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                      }`}
                      onClick={() => handleMediaSelect(media)}
                    >
                      {/* Media Preview */}
                      <div className="aspect-square bg-muted">
                        {media?.type === 'image' ? (
                          <Image
                            src={media?.url}
                            alt={media?.name}
                            className="w-full h-full object-cover"
                          />
                        ) : media?.type === 'video' ? (
                          <div className="w-full h-full flex items-center justify-center bg-gray-900">
                            <Icon name="Play" size={24} className="text-white" />
                          </div>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Icon name="FileText" size={24} className="text-muted-foreground" />
                          </div>
                        )}
                      </div>

                      {/* Selection Indicator */}
                      <div className={`absolute top-2 right-2 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-micro ${
                        isSelected(media?.id)
                          ? 'bg-primary border-primary' :'bg-white border-gray-300 opacity-0 group-hover:opacity-100'
                      }`}>
                        {isSelected(media?.id) && (
                          <Icon name="Check" size={12} color="white" />
                        )}
                      </div>

                      {/* Optimization Status */}
                      {!media?.optimized && (
                        <div className="absolute top-2 left-2 px-2 py-1 bg-warning text-warning-foreground text-xs rounded">
                          <Icon name="AlertTriangle" size={10} className="inline mr-1" />
                          Optimize
                        </div>
                      )}

                      {/* Media Info */}
                      <div className="p-2">
                        <div className="text-xs font-medium text-foreground truncate">
                          {media?.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {media?.size} • {media?.dimensions}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {sortedMedia?.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-64 text-center">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                      <Icon name="Search" size={24} className="text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-2">No media found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your search or filter criteria
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="text-sm text-muted-foreground">
            {selectedFiles?.length > 0 && (
              <span>{selectedFiles?.length} file{selectedFiles?.length !== 1 ? 's' : ''} selected</span>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={onClose}
              disabled={selectedFiles?.length === 0}
              iconName="Check"
              iconPosition="left"
            >
              Use Selected ({selectedFiles?.length})
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaLibraryModal;