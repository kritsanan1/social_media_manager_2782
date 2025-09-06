import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SearchFilters = ({ 
  filters, 
  onFiltersChange, 
  onClearFilters,
  isVisible,
  onToggleVisibility 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleArrayFilterChange = (key, value, checked) => {
    const currentArray = localFilters?.[key] || [];
    const newArray = checked 
      ? [...currentArray, value]
      : currentArray?.filter(item => item !== value);
    
    handleFilterChange(key, newArray);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      search: '',
      fileTypes: [],
      platforms: [],
      dateRange: { start: '', end: '' },
      sizeRange: { min: '', max: '' },
      dimensions: { width: '', height: '' },
      tags: [],
      usage: '',
      folder: ''
    };
    setLocalFilters(clearedFilters);
    onClearFilters();
  };

  const fileTypes = [
    { value: 'image/jpeg', label: 'JPEG', count: 245 },
    { value: 'image/png', label: 'PNG', count: 189 },
    { value: 'image/gif', label: 'GIF', count: 67 },
    { value: 'image/webp', label: 'WebP', count: 34 },
    { value: 'video/mp4', label: 'MP4', count: 78 },
    { value: 'video/mov', label: 'MOV', count: 23 }
  ];

  const platforms = [
    { value: 'twitter', label: 'Twitter', count: 156 },
    { value: 'facebook', label: 'Facebook', count: 234 },
    { value: 'linkedin', label: 'LinkedIn', count: 98 },
    { value: 'instagram', label: 'Instagram', count: 187 }
  ];

  const commonTags = [
    { value: 'marketing', label: 'Marketing', count: 89 },
    { value: 'campaign', label: 'Campaign', count: 67 },
    { value: 'brand', label: 'Brand', count: 45 },
    { value: 'product', label: 'Product', count: 78 },
    { value: 'event', label: 'Event', count: 34 },
    { value: 'announcement', label: 'Announcement', count: 23 }
  ];

  const usageOptions = [
    { value: 'unused', label: 'Unused Assets' },
    { value: 'low', label: 'Low Usage (1-5 times)' },
    { value: 'medium', label: 'Medium Usage (6-20 times)' },
    { value: 'high', label: 'High Usage (20+ times)' }
  ];

  if (!isVisible) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={onToggleVisibility}
        className="mb-4"
      >
        <Icon name="Filter" size={16} className="mr-2" />
        Show Filters
      </Button>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-foreground flex items-center">
          <Icon name="Filter" size={16} className="mr-2" />
          Advanced Filters
        </h3>
        <div className="flex space-x-2">
          <Button variant="ghost" size="sm" onClick={clearAllFilters}>
            Clear All
          </Button>
          <Button variant="ghost" size="icon" onClick={onToggleVisibility}>
            <Icon name="X" size={16} />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Search */}
        <div>
          <Input
            label="Search Assets"
            type="search"
            placeholder="Search by name, description..."
            value={localFilters?.search || ''}
            onChange={(e) => handleFilterChange('search', e?.target?.value)}
          />
        </div>

        {/* File Types */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            File Types
          </label>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {fileTypes?.map(type => (
              <Checkbox
                key={type?.value}
                label={`${type?.label} (${type?.count})`}
                checked={(localFilters?.fileTypes || [])?.includes(type?.value)}
                onChange={(e) => handleArrayFilterChange('fileTypes', type?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Platforms */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Platform Compatibility
          </label>
          <div className="space-y-2">
            {platforms?.map(platform => (
              <Checkbox
                key={platform?.value}
                label={`${platform?.label} (${platform?.count})`}
                checked={(localFilters?.platforms || [])?.includes(platform?.value)}
                onChange={(e) => handleArrayFilterChange('platforms', platform?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Date Added
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="date"
              placeholder="From"
              value={localFilters?.dateRange?.start || ''}
              onChange={(e) => handleFilterChange('dateRange', {
                ...localFilters?.dateRange,
                start: e?.target?.value
              })}
            />
            <Input
              type="date"
              placeholder="To"
              value={localFilters?.dateRange?.end || ''}
              onChange={(e) => handleFilterChange('dateRange', {
                ...localFilters?.dateRange,
                end: e?.target?.value
              })}
            />
          </div>
        </div>

        {/* File Size Range */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            File Size (MB)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={localFilters?.sizeRange?.min || ''}
              onChange={(e) => handleFilterChange('sizeRange', {
                ...localFilters?.sizeRange,
                min: e?.target?.value
              })}
            />
            <Input
              type="number"
              placeholder="Max"
              value={localFilters?.sizeRange?.max || ''}
              onChange={(e) => handleFilterChange('sizeRange', {
                ...localFilters?.sizeRange,
                max: e?.target?.value
              })}
            />
          </div>
        </div>

        {/* Dimensions */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Dimensions (px)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Width"
              value={localFilters?.dimensions?.width || ''}
              onChange={(e) => handleFilterChange('dimensions', {
                ...localFilters?.dimensions,
                width: e?.target?.value
              })}
            />
            <Input
              type="number"
              placeholder="Height"
              value={localFilters?.dimensions?.height || ''}
              onChange={(e) => handleFilterChange('dimensions', {
                ...localFilters?.dimensions,
                height: e?.target?.value
              })}
            />
          </div>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Tags
          </label>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {commonTags?.map(tag => (
              <Checkbox
                key={tag?.value}
                label={`${tag?.label} (${tag?.count})`}
                checked={(localFilters?.tags || [])?.includes(tag?.value)}
                onChange={(e) => handleArrayFilterChange('tags', tag?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Usage */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Usage Frequency
          </label>
          <select
            value={localFilters?.usage || ''}
            onChange={(e) => handleFilterChange('usage', e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
          >
            <option value="">All Assets</option>
            {usageOptions?.map(option => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>

        {/* Color Palette */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Dominant Colors
          </label>
          <div className="flex flex-wrap gap-2">
            {['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F']?.map(color => (
              <button
                key={color}
                className="w-8 h-8 rounded-full border-2 border-border hover:border-primary transition-micro"
                style={{ backgroundColor: color }}
                onClick={() => handleFilterChange('dominantColor', color)}
                title={`Filter by ${color}`}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Active Filters Summary */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex flex-wrap gap-2">
          {Object.entries(localFilters)?.map(([key, value]) => {
            if (!value || (Array.isArray(value) && value?.length === 0)) return null;
            
            const getFilterLabel = () => {
              if (key === 'search' && value) return `Search: "${value}"`;
              if (key === 'fileTypes' && value?.length > 0) return `Types: ${value?.length}`;
              if (key === 'platforms' && value?.length > 0) return `Platforms: ${value?.length}`;
              if (key === 'tags' && value?.length > 0) return `Tags: ${value?.length}`;
              if (key === 'usage' && value) return `Usage: ${usageOptions?.find(o => o?.value === value)?.label}`;
              if (key === 'dateRange' && (value?.start || value?.end)) return 'Date Range';
              if (key === 'sizeRange' && (value?.min || value?.max)) return 'Size Range';
              if (key === 'dimensions' && (value?.width || value?.height)) return 'Dimensions';
              return null;
            };

            const label = getFilterLabel();
            if (!label) return null;

            return (
              <span
                key={key}
                className="inline-flex items-center px-2 py-1 text-xs bg-primary text-primary-foreground rounded-full"
              >
                {label}
                <button
                  onClick={() => handleFilterChange(key, Array.isArray(value) ? [] : '')}
                  className="ml-1 hover:bg-primary-foreground/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={10} />
                </button>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;