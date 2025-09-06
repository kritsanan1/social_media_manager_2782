import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ filters, onFiltersChange, onSavePreset, savedPresets, onLoadPreset }) => {
  const [presetName, setPresetName] = useState('');
  const [showSavePreset, setShowSavePreset] = useState(false);

  const platformOptions = [
    { value: 'all', label: 'All Platforms' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'instagram', label: 'Instagram' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'published', label: 'Published' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'failed', label: 'Failed' },
    { value: 'draft', label: 'Draft' }
  ];

  const campaignOptions = [
    { value: 'all', label: 'All Campaigns' },
    { value: 'q4-launch', label: 'Q4 Product Launch' },
    { value: 'holiday-2024', label: 'Holiday Campaign 2024' },
    { value: 'brand-awareness', label: 'Brand Awareness' },
    { value: 'customer-retention', label: 'Customer Retention' }
  ];

  const engagementRanges = [
    { value: 'all', label: 'All Engagement' },
    { value: 'high', label: 'High (>1000)' },
    { value: 'medium', label: 'Medium (100-1000)' },
    { value: 'low', label: 'Low (<100)' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const handleSavePreset = () => {
    if (presetName?.trim()) {
      onSavePreset(presetName, filters);
      setPresetName('');
      setShowSavePreset(false);
    }
  };

  const clearAllFilters = () => {
    onFiltersChange({
      platform: 'all',
      status: 'all',
      campaign: 'all',
      dateRange: 'last-30-days',
      engagement: 'all',
      searchQuery: '',
      showCostData: false,
      showROIMetrics: false
    });
  };

  return (
    <div className="w-full h-full bg-card border-r border-border overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Filters</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            iconName="X"
            iconSize={16}
          >
            Clear All
          </Button>
        </div>

        {/* Search */}
        <div>
          <Input
            label="Search Content"
            type="search"
            placeholder="Search posts, hashtags, mentions..."
            value={filters?.searchQuery}
            onChange={(e) => handleFilterChange('searchQuery', e?.target?.value)}
          />
        </div>

        {/* Platform Filter */}
        <div>
          <Select
            label="Platform"
            options={platformOptions}
            value={filters?.platform}
            onChange={(value) => handleFilterChange('platform', value)}
          />
        </div>

        {/* Status Filter */}
        <div>
          <Select
            label="Status"
            options={statusOptions}
            value={filters?.status}
            onChange={(value) => handleFilterChange('status', value)}
          />
        </div>

        {/* Campaign Filter */}
        <div>
          <Select
            label="Campaign"
            options={campaignOptions}
            value={filters?.campaign}
            onChange={(value) => handleFilterChange('campaign', value)}
          />
        </div>

        {/* Date Range */}
        <div>
          <Select
            label="Date Range"
            options={[
              { value: 'today', label: 'Today' },
              { value: 'yesterday', label: 'Yesterday' },
              { value: 'last-7-days', label: 'Last 7 days' },
              { value: 'last-30-days', label: 'Last 30 days' },
              { value: 'last-90-days', label: 'Last 90 days' },
              { value: 'custom', label: 'Custom Range' }
            ]}
            value={filters?.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
          />
        </div>

        {/* Engagement Range */}
        <div>
          <Select
            label="Engagement Level"
            options={engagementRanges}
            value={filters?.engagement}
            onChange={(value) => handleFilterChange('engagement', value)}
          />
        </div>

        {/* Advanced Options */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">Advanced Options</h4>
          
          <Checkbox
            label="Show Cost Data"
            description="Display advertising spend and cost metrics"
            checked={filters?.showCostData}
            onChange={(e) => handleFilterChange('showCostData', e?.target?.checked)}
          />

          <Checkbox
            label="Show ROI Metrics"
            description="Include return on investment calculations"
            checked={filters?.showROIMetrics}
            onChange={(e) => handleFilterChange('showROIMetrics', e?.target?.checked)}
          />
        </div>

        {/* Saved Presets */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">Saved Presets</h4>
          
          {savedPresets?.length > 0 && (
            <div className="space-y-2">
              {savedPresets?.map((preset) => (
                <div key={preset?.id} className="flex items-center justify-between p-2 bg-muted rounded-md">
                  <span className="text-sm text-foreground">{preset?.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onLoadPreset(preset)}
                    iconName="Download"
                    iconSize={14}
                  >
                    Load
                  </Button>
                </div>
              ))}
            </div>
          )}

          {!showSavePreset ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSavePreset(true)}
              iconName="Save"
              iconSize={16}
              fullWidth
            >
              Save Current Filters
            </Button>
          ) : (
            <div className="space-y-2">
              <Input
                placeholder="Preset name..."
                value={presetName}
                onChange={(e) => setPresetName(e?.target?.value)}
              />
              <div className="flex space-x-2">
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleSavePreset}
                  disabled={!presetName?.trim()}
                >
                  Save
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowSavePreset(false);
                    setPresetName('');
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Export Options */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Export Data</h4>
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconSize={16}
              fullWidth
            >
              Export CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="FileText"
              iconSize={16}
              fullWidth
            >
              Export PDF Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;