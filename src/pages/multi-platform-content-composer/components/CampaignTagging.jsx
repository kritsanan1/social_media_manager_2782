import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const CampaignTagging = ({ 
  selectedCampaign, 
  onCampaignChange, 
  tags, 
  onTagsChange, 
  audienceTargeting, 
  onAudienceChange,
  abTesting,
  onAbTestingChange 
}) => {
  const [showCampaignForm, setShowCampaignForm] = useState(false);
  const [newCampaignName, setNewCampaignName] = useState('');
  const [newTag, setNewTag] = useState('');

  // Mock campaigns data
  const campaigns = [
    { value: 'q1-2025-launch', label: 'Q1 2025 Product Launch' },
    { value: 'brand-awareness', label: 'Brand Awareness Campaign' },
    { value: 'holiday-promo', label: 'Holiday Promotion 2024' },
    { value: 'customer-retention', label: 'Customer Retention Drive' },
    { value: 'thought-leadership', label: 'Thought Leadership Series' }
  ];

  // Mock audience segments
  const audienceSegments = [
    { value: 'all', label: 'All Followers' },
    { value: 'enterprise', label: 'Enterprise Customers' },
    { value: 'smb', label: 'Small & Medium Business' },
    { value: 'prospects', label: 'Prospects & Leads' },
    { value: 'partners', label: 'Partners & Resellers' },
    { value: 'employees', label: 'Employees & Advocates' }
  ];

  // Mock geographic targeting
  const geoTargets = [
    { value: 'global', label: 'Global' },
    { value: 'north-america', label: 'North America' },
    { value: 'europe', label: 'Europe' },
    { value: 'asia-pacific', label: 'Asia Pacific' },
    { value: 'custom', label: 'Custom Locations' }
  ];

  // Predefined tags
  const predefinedTags = [
    'product-launch', 'announcement', 'behind-the-scenes', 'customer-story',
    'industry-news', 'company-culture', 'thought-leadership', 'educational',
    'promotional', 'event', 'webinar', 'case-study', 'testimonial', 'trending'
  ];

  const handleCreateCampaign = () => {
    if (newCampaignName?.trim()) {
      const newCampaign = {
        value: newCampaignName?.toLowerCase()?.replace(/\s+/g, '-'),
        label: newCampaignName
      };
      onCampaignChange(newCampaign?.value);
      setNewCampaignName('');
      setShowCampaignForm(false);
    }
  };

  const handleAddTag = () => {
    if (newTag?.trim() && !tags?.includes(newTag?.trim())) {
      onTagsChange([...tags, newTag?.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    onTagsChange(tags?.filter(tag => tag !== tagToRemove));
  };

  const handlePredefinedTag = (tag) => {
    if (!tags?.includes(tag)) {
      onTagsChange([...tags, tag]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Campaign Selection */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-medium text-foreground">Campaign</label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowCampaignForm(!showCampaignForm)}
            iconName="Plus"
            iconPosition="left"
          >
            New Campaign
          </Button>
        </div>

        {showCampaignForm ? (
          <div className="flex space-x-2 mb-3">
            <Input
              placeholder="Campaign name"
              value={newCampaignName}
              onChange={(e) => setNewCampaignName(e?.target?.value)}
              className="flex-1"
            />
            <Button
              variant="default"
              size="sm"
              onClick={handleCreateCampaign}
              iconName="Check"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCampaignForm(false)}
              iconName="X"
            />
          </div>
        ) : null}

        <Select
          options={campaigns}
          value={selectedCampaign}
          onChange={onCampaignChange}
          placeholder="Select or create a campaign"
          searchable
        />
      </div>
      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">Tags</label>
        
        {/* Current Tags */}
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {tags?.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary/10 text-primary border border-primary/20"
              >
                #{tag}
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="ml-2 hover:text-primary/70 transition-micro"
                >
                  <Icon name="X" size={12} />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Add New Tag */}
        <div className="flex space-x-2 mb-3">
          <Input
            placeholder="Add custom tag"
            value={newTag}
            onChange={(e) => setNewTag(e?.target?.value)}
            onKeyPress={(e) => e?.key === 'Enter' && handleAddTag()}
            className="flex-1"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddTag}
            iconName="Plus"
          />
        </div>

        {/* Predefined Tags */}
        <div>
          <div className="text-xs text-muted-foreground mb-2">Quick Tags:</div>
          <div className="flex flex-wrap gap-1">
            {predefinedTags?.map((tag) => (
              <button
                key={tag}
                onClick={() => handlePredefinedTag(tag)}
                className={`px-2 py-1 text-xs rounded border transition-micro ${
                  tags?.includes(tag)
                    ? 'bg-primary/10 text-primary border-primary/20' :'bg-muted text-muted-foreground border-border hover:border-primary/50'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Audience Targeting */}
      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium text-foreground mb-4">Audience Targeting</h3>
        
        <div className="space-y-4">
          <Select
            label="Target Audience"
            options={audienceSegments}
            value={audienceTargeting?.segment}
            onChange={(value) => onAudienceChange({ ...audienceTargeting, segment: value })}
          />

          <Select
            label="Geographic Targeting"
            options={geoTargets}
            value={audienceTargeting?.geography}
            onChange={(value) => onAudienceChange({ ...audienceTargeting, geography: value })}
          />

          {/* Advanced Targeting Options */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Age Range</label>
              <div className="flex space-x-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={audienceTargeting?.ageMin}
                  onChange={(e) => onAudienceChange({ ...audienceTargeting, ageMin: e?.target?.value })}
                  className="w-20"
                />
                <span className="self-center text-muted-foreground">-</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={audienceTargeting?.ageMax}
                  onChange={(e) => onAudienceChange({ ...audienceTargeting, ageMax: e?.target?.value })}
                  className="w-20"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Interests</label>
              <Input
                placeholder="e.g., technology, marketing"
                value={audienceTargeting?.interests}
                onChange={(e) => onAudienceChange({ ...audienceTargeting, interests: e?.target?.value })}
              />
            </div>
          </div>
        </div>
      </div>
      {/* A/B Testing */}
      <div className="border-t border-border pt-6">
        <div className="flex items-start space-x-2 mb-4">
          <Checkbox
            checked={abTesting?.enabled}
            onChange={(e) => onAbTestingChange({ ...abTesting, enabled: e?.target?.checked })}
          />
          <div>
            <label className="text-sm font-medium text-foreground">Enable A/B Testing</label>
            <p className="text-xs text-muted-foreground">
              Test different versions of your content to optimize performance
            </p>
          </div>
        </div>

        {abTesting?.enabled && (
          <div className="ml-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Test Variable</label>
              <Select
                options={[
                  { value: 'content', label: 'Content Variation' },
                  { value: 'timing', label: 'Posting Time' },
                  { value: 'hashtags', label: 'Hashtag Strategy' },
                  { value: 'media', label: 'Media Type' }
                ]}
                value={abTesting?.variable}
                onChange={(value) => onAbTestingChange({ ...abTesting, variable: value })}
                placeholder="Select test variable"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Traffic Split (%)"
                type="number"
                min="10"
                max="90"
                value={abTesting?.trafficSplit}
                onChange={(e) => onAbTestingChange({ ...abTesting, trafficSplit: e?.target?.value })}
                placeholder="50"
              />
              <Input
                label="Test Duration (days)"
                type="number"
                min="1"
                max="30"
                value={abTesting?.duration}
                onChange={(e) => onAbTestingChange({ ...abTesting, duration: e?.target?.value })}
                placeholder="7"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Success Metric</label>
              <Select
                options={[
                  { value: 'engagement', label: 'Engagement Rate' },
                  { value: 'clicks', label: 'Click-through Rate' },
                  { value: 'shares', label: 'Share Rate' },
                  { value: 'conversions', label: 'Conversion Rate' }
                ]}
                value={abTesting?.metric}
                onChange={(value) => onAbTestingChange({ ...abTesting, metric: value })}
                placeholder="Select success metric"
              />
            </div>
          </div>
        )}
      </div>
      {/* Campaign Summary */}
      <div className="bg-muted p-4 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="Target" size={16} className="text-primary" />
          <span className="font-medium text-foreground">Campaign Summary</span>
        </div>
        <div className="text-sm text-muted-foreground space-y-1">
          {selectedCampaign && (
            <div><strong>Campaign:</strong> {campaigns?.find(c => c?.value === selectedCampaign)?.label || selectedCampaign}</div>
          )}
          {tags?.length > 0 && (
            <div><strong>Tags:</strong> {tags?.join(', ')}</div>
          )}
          <div><strong>Audience:</strong> {audienceSegments?.find(a => a?.value === audienceTargeting?.segment)?.label || 'All Followers'}</div>
          <div><strong>Geography:</strong> {geoTargets?.find(g => g?.value === audienceTargeting?.geography)?.label || 'Global'}</div>
          {abTesting?.enabled && (
            <div><strong>A/B Test:</strong> {abTesting?.variable} ({abTesting?.trafficSplit}% split)</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CampaignTagging;