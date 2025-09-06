import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const PreviewPanel = ({ content, selectedPlatforms, mediaFiles, userProfile }) => {
  const [activePreview, setActivePreview] = useState('twitter');

  const platforms = {
    twitter: {
      name: 'Twitter',
      icon: 'Twitter',
      color: 'text-blue-500',
      maxChars: 280,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    facebook: {
      name: 'Facebook',
      icon: 'Facebook',
      color: 'text-blue-600',
      maxChars: 63206,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    linkedin: {
      name: 'LinkedIn',
      icon: 'Linkedin',
      color: 'text-blue-700',
      maxChars: 3000,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    instagram: {
      name: 'Instagram',
      icon: 'Instagram',
      color: 'text-pink-500',
      maxChars: 2200,
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200'
    }
  };

  const formatContent = (text, platform) => {
    if (!text) return '';
    
    // Convert markdown-style formatting to HTML
    let formatted = text?.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')?.replace(/\*(.*?)\*/g, '<em>$1</em>')?.replace(/#(\w+)/g, '<span class="text-blue-600 font-medium">#$1</span>')?.replace(/@(\w+)/g, '<span class="text-blue-600 font-medium">@$1</span>');

    // Platform-specific formatting
    if (platform === 'twitter') {
      formatted = formatted?.replace(/(https?:\/\/[^\s]+)/g, '<span class="text-blue-500">$1</span>');
    }

    return formatted;
  };

  const getCharacterCount = (platform) => {
    const current = content?.length;
    const max = platforms?.[platform]?.maxChars || 280;
    return { current, max, isOverLimit: current > max };
  };

  const renderTwitterPreview = () => {
    const charCount = getCharacterCount('twitter');
    
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-4 max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-start space-x-3 mb-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Icon name="User" size={20} color="white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-1">
              <span className="font-bold text-gray-900">{userProfile?.name}</span>
              <Icon name="BadgeCheck" size={16} className="text-blue-500" />
              <span className="text-gray-500">@{userProfile?.username}</span>
              <span className="text-gray-500">·</span>
              <span className="text-gray-500">now</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
        </div>
        {/* Content */}
        <div className="mb-3">
          <div 
            className="text-gray-900 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: formatContent(content, 'twitter') }}
          />
        </div>
        {/* Media */}
        {mediaFiles?.length > 0 && (
          <div className="mb-3 rounded-xl overflow-hidden border border-gray-200">
            {mediaFiles?.length === 1 ? (
              <div className="aspect-video">
                <Image
                  src={mediaFiles?.[0]?.preview}
                  alt="Media preview"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-0.5">
                {mediaFiles?.slice(0, 4)?.map((file, index) => (
                  <div key={index} className="aspect-square">
                    <Image
                      src={file?.preview}
                      alt={`Media ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {/* Actions */}
        <div className="flex items-center justify-between text-gray-500 pt-2">
          <div className="flex items-center space-x-6">
            <button className="flex items-center space-x-1 hover:text-blue-500 transition-micro">
              <Icon name="MessageCircle" size={16} />
              <span className="text-sm">24</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-green-500 transition-micro">
              <Icon name="Repeat2" size={16} />
              <span className="text-sm">12</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-red-500 transition-micro">
              <Icon name="Heart" size={16} />
              <span className="text-sm">156</span>
            </button>
            <button className="hover:text-blue-500 transition-micro">
              <Icon name="Share" size={16} />
            </button>
          </div>
        </div>
        {/* Character Count */}
        <div className="flex justify-end mt-2">
          <span className={`text-xs ${charCount?.isOverLimit ? 'text-red-500' : 'text-gray-500'}`}>
            {charCount?.current}/{charCount?.max}
          </span>
        </div>
      </div>
    );
  };

  const renderFacebookPreview = () => {
    const charCount = getCharacterCount('facebook');
    
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Icon name="User" size={20} color="white" />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-gray-900">{userProfile?.name}</div>
            <div className="text-xs text-gray-500 flex items-center">
              <span>Just now</span>
              <span className="mx-1">·</span>
              <Icon name="Globe" size={12} />
            </div>
          </div>
          <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
        </div>
        {/* Content */}
        <div className="mb-3">
          <div 
            className="text-gray-900 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: formatContent(content, 'facebook') }}
          />
        </div>
        {/* Media */}
        {mediaFiles?.length > 0 && (
          <div className="mb-3 -mx-4">
            <div className="aspect-video bg-gray-100">
              <Image
                src={mediaFiles?.[0]?.preview}
                alt="Media preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}
        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 rounded-md transition-micro">
            <Icon name="ThumbsUp" size={16} className="text-blue-600" />
            <span className="text-sm text-gray-700">Like</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 rounded-md transition-micro">
            <Icon name="MessageCircle" size={16} className="text-gray-600" />
            <span className="text-sm text-gray-700">Comment</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 rounded-md transition-micro">
            <Icon name="Share" size={16} className="text-gray-600" />
            <span className="text-sm text-gray-700">Share</span>
          </button>
        </div>
        {/* Character Count */}
        <div className="flex justify-end mt-2">
          <span className={`text-xs ${charCount?.isOverLimit ? 'text-red-500' : 'text-gray-500'}`}>
            {charCount?.current}/{charCount?.max}
          </span>
        </div>
      </div>
    );
  };

  const renderLinkedInPreview = () => {
    const charCount = getCharacterCount('linkedin');
    
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-start space-x-3 mb-3">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <Icon name="User" size={24} color="white" />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-gray-900">{userProfile?.name}</div>
            <div className="text-sm text-gray-600">{userProfile?.title}</div>
            <div className="text-xs text-gray-500">Just now</div>
          </div>
          <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
        </div>
        {/* Content */}
        <div className="mb-3">
          <div 
            className="text-gray-900 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: formatContent(content, 'linkedin') }}
          />
        </div>
        {/* Media */}
        {mediaFiles?.length > 0 && (
          <div className="mb-3 -mx-4">
            <div className="aspect-video bg-gray-100">
              <Image
                src={mediaFiles?.[0]?.preview}
                alt="Media preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}
        {/* Engagement Stats */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3 pb-2 border-b border-gray-100">
          <div className="flex items-center space-x-4">
            <span>👍 15 reactions</span>
            <span>5 comments</span>
          </div>
          <span>2 shares</span>
        </div>
        {/* Actions */}
        <div className="flex items-center justify-between">
          <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 rounded-md transition-micro">
            <Icon name="ThumbsUp" size={16} className="text-gray-600" />
            <span className="text-sm text-gray-700">Like</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 rounded-md transition-micro">
            <Icon name="MessageCircle" size={16} className="text-gray-600" />
            <span className="text-sm text-gray-700">Comment</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 rounded-md transition-micro">
            <Icon name="Repeat2" size={16} className="text-gray-600" />
            <span className="text-sm text-gray-700">Repost</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 rounded-md transition-micro">
            <Icon name="Send" size={16} className="text-gray-600" />
            <span className="text-sm text-gray-700">Send</span>
          </button>
        </div>
        {/* Character Count */}
        <div className="flex justify-end mt-2">
          <span className={`text-xs ${charCount?.isOverLimit ? 'text-red-500' : 'text-gray-500'}`}>
            {charCount?.current}/{charCount?.max}
          </span>
        </div>
      </div>
    );
  };

  const renderInstagramPreview = () => {
    const charCount = getCharacterCount('instagram');
    
    return (
      <div className="bg-white border border-gray-200 rounded-lg max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-0.5">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={12} color="white" />
                </div>
              </div>
            </div>
            <span className="font-semibold text-gray-900">{userProfile?.username}</span>
          </div>
          <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
        </div>
        {/* Media */}
        {mediaFiles?.length > 0 && (
          <div className="aspect-square bg-gray-100">
            <Image
              src={mediaFiles?.[0]?.preview}
              alt="Instagram post"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        {/* Actions */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-4">
              <button className="hover:text-red-500 transition-micro">
                <Icon name="Heart" size={24} />
              </button>
              <button className="hover:text-gray-600 transition-micro">
                <Icon name="MessageCircle" size={24} />
              </button>
              <button className="hover:text-gray-600 transition-micro">
                <Icon name="Send" size={24} />
              </button>
            </div>
            <button className="hover:text-gray-600 transition-micro">
              <Icon name="Bookmark" size={24} />
            </button>
          </div>

          {/* Likes */}
          <div className="text-sm font-semibold text-gray-900 mb-2">
            142 likes
          </div>

          {/* Caption */}
          <div className="text-sm text-gray-900">
            <span className="font-semibold">{userProfile?.username}</span>
            <span className="ml-2" dangerouslySetInnerHTML={{ __html: formatContent(content, 'instagram') }} />
          </div>

          {/* Comments */}
          <div className="text-sm text-gray-500 mt-2">
            View all 8 comments
          </div>

          {/* Time */}
          <div className="text-xs text-gray-400 mt-2">
            Just now
          </div>
        </div>
        {/* Character Count */}
        <div className="px-4 pb-4">
          <div className="flex justify-end">
            <span className={`text-xs ${charCount?.isOverLimit ? 'text-red-500' : 'text-gray-500'}`}>
              {charCount?.current}/{charCount?.max}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderPreview = () => {
    switch (activePreview) {
      case 'twitter':
        return renderTwitterPreview();
      case 'facebook':
        return renderFacebookPreview();
      case 'linkedin':
        return renderLinkedInPreview();
      case 'instagram':
        return renderInstagramPreview();
      default:
        return renderTwitterPreview();
    }
  };

  const availablePlatforms = selectedPlatforms?.length > 0 ? selectedPlatforms : ['twitter'];

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Live Preview</h2>
        
        {/* Platform Tabs */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg">
          {availablePlatforms?.map((platformId) => {
            const platform = platforms?.[platformId];
            return (
              <button
                key={platformId}
                onClick={() => setActivePreview(platformId)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-micro ${
                  activePreview === platformId
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={platform?.icon} size={16} className={platform?.color} />
                <span>{platform?.name}</span>
              </button>
            );
          })}
        </div>
      </div>
      {/* Preview Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {content || mediaFiles?.length > 0 ? (
          <div className="flex justify-center">
            {renderPreview()}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <Icon name="Eye" size={24} className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Preview Your Post</h3>
            <p className="text-muted-foreground max-w-sm">
              Start typing your content or upload media to see how your post will appear on different platforms.
            </p>
          </div>
        )}
      </div>
      {/* Platform Insights */}
      <div className="p-4 border-t border-border bg-muted">
        <div className="text-sm text-muted-foreground">
          <div className="flex items-center justify-between mb-2">
            <span>Optimal posting times:</span>
            <Button variant="ghost" size="sm" iconName="Clock">
              View Schedule
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>Twitter: 9:00 AM - 10:00 AM</div>
            <div>Facebook: 1:00 PM - 3:00 PM</div>
            <div>LinkedIn: 8:00 AM - 10:00 AM</div>
            <div>Instagram: 11:00 AM - 1:00 PM</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewPanel;