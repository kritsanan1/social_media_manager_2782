import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BulkUploadModal = ({ isOpen, onClose, onUpload }) => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [isUploading, setIsUploading] = useState(false);
  const [defaultTags, setDefaultTags] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('root');
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFiles(Array.from(e?.dataTransfer?.files));
    }
  };

  const handleFiles = (newFiles) => {
    const validFiles = newFiles?.filter(file => {
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/mov'];
      return validTypes?.includes(file?.type) && file?.size <= 50 * 1024 * 1024; // 50MB limit
    });

    const filesWithMetadata = validFiles?.map(file => ({
      id: Math.random()?.toString(36)?.substr(2, 9),
      file,
      name: file?.name,
      size: file?.size,
      type: file?.type,
      status: 'pending',
      tags: defaultTags?.split(',')?.map(tag => tag?.trim())?.filter(Boolean),
      folder: selectedFolder,
      preview: file?.type?.startsWith('image/') ? URL.createObjectURL(file) : null
    }));

    setFiles(prev => [...prev, ...filesWithMetadata]);
  };

  const removeFile = (fileId) => {
    setFiles(prev => prev?.filter(f => f?.id !== fileId));
  };

  const updateFileMetadata = (fileId, updates) => {
    setFiles(prev => prev?.map(f => 
      f?.id === fileId ? { ...f, ...updates } : f
    ));
  };

  const handleUpload = async () => {
    setIsUploading(true);
    
    for (const fileData of files) {
      if (fileData?.status === 'completed') continue;
      
      setFiles(prev => prev?.map(f => 
        f?.id === fileData?.id ? { ...f, status: 'uploading' } : f
      ));

      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        setUploadProgress(prev => ({ ...prev, [fileData?.id]: progress }));
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      setFiles(prev => prev?.map(f => 
        f?.id === fileData?.id ? { ...f, status: 'completed' } : f
      ));
    }

    setIsUploading(false);
    
    // Call the upload callback with file data
    onUpload(files);
    
    // Reset after successful upload
    setTimeout(() => {
      setFiles([]);
      setUploadProgress({});
      onClose();
    }, 1000);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return 'Clock';
      case 'uploading': return 'Upload';
      case 'completed': return 'CheckCircle';
      case 'error': return 'AlertCircle';
      default: return 'File';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-muted-foreground';
      case 'uploading': return 'text-primary';
      case 'completed': return 'text-success';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-card border border-border rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Bulk Upload Assets</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Upload Area */}
        <div className="p-6 border-b border-border">
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-micro ${
              dragActive 
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Icon name="Upload" size={48} className="mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium text-foreground mb-2">
              Drop files here or click to browse
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Supports JPEG, PNG, GIF, WebP, MP4, MOV up to 50MB each
            </p>
            <Button 
              variant="outline" 
              onClick={() => fileInputRef?.current?.click()}
            >
              <Icon name="FolderOpen" size={16} className="mr-2" />
              Browse Files
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={(e) => handleFiles(Array.from(e?.target?.files || []))}
              className="hidden"
            />
          </div>

          {/* Upload Settings */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <Input
              label="Default Tags (comma-separated)"
              value={defaultTags}
              onChange={(e) => setDefaultTags(e?.target?.value)}
              placeholder="marketing, campaign, social"
            />
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Upload to Folder
              </label>
              <select
                value={selectedFolder}
                onChange={(e) => setSelectedFolder(e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
              >
                <option value="root">Root Folder</option>
                <option value="campaigns">Campaigns</option>
                <option value="brand-assets">Brand Assets</option>
                <option value="stock-photos">Stock Photos</option>
                <option value="videos">Videos</option>
              </select>
            </div>
          </div>
        </div>

        {/* File List */}
        {files?.length > 0 && (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-foreground">
                Files to Upload ({files?.length})
              </h3>
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setFiles([])}
                  disabled={isUploading}
                >
                  Clear All
                </Button>
                <Button 
                  variant="default" 
                  size="sm"
                  onClick={handleUpload}
                  disabled={isUploading || files?.length === 0}
                  loading={isUploading}
                >
                  Upload All
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {files?.map(fileData => (
                <div key={fileData?.id} className="flex items-center p-3 border border-border rounded-lg">
                  {/* Preview */}
                  <div className="w-12 h-12 bg-muted rounded mr-3 overflow-hidden flex-shrink-0">
                    {fileData?.preview ? (
                      <img
                        src={fileData?.preview}
                        alt={fileData?.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Icon name="File" size={20} className="text-muted-foreground" />
                      </div>
                    )}
                  </div>

                  {/* File Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-foreground truncate">
                        {fileData?.name}
                      </h4>
                      <div className="flex items-center space-x-2">
                        <Icon 
                          name={getStatusIcon(fileData?.status)} 
                          size={16} 
                          className={getStatusColor(fileData?.status)} 
                        />
                        {!isUploading && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFile(fileData?.id)}
                            className="h-6 w-6"
                          >
                            <Icon name="X" size={12} />
                          </Button>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{formatFileSize(fileData?.size)} • {fileData?.type}</span>
                      {fileData?.status === 'uploading' && (
                        <span>{uploadProgress?.[fileData?.id] || 0}%</span>
                      )}
                    </div>

                    {/* Progress Bar */}
                    {fileData?.status === 'uploading' && (
                      <div className="w-full bg-muted rounded-full h-1 mt-2">
                        <div
                          className="bg-primary h-1 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress?.[fileData?.id] || 0}%` }}
                        />
                      </div>
                    )}

                    {/* Tags */}
                    {fileData?.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {fileData?.tags?.map(tag => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2 py-0.5 text-xs bg-muted text-muted-foreground rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="text-sm text-muted-foreground">
            {files?.length > 0 && (
              <>
                Total size: {formatFileSize(files?.reduce((sum, f) => sum + f?.size, 0))}
              </>
            )}
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={onClose} disabled={isUploading}>
              Cancel
            </Button>
            {files?.length > 0 && (
              <Button 
                variant="default" 
                onClick={handleUpload}
                disabled={isUploading}
                loading={isUploading}
              >
                Upload {files?.length} Files
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkUploadModal;