import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CompositionPanel from './components/CompositionPanel';
import PreviewPanel from './components/PreviewPanel';
import SchedulingModal from './components/SchedulingModal';
import MediaLibraryModal from './components/MediaLibraryModal';
import CampaignTagging from './components/CampaignTagging';

const MultiPlatformContentComposer = () => {
  // Content state
  const [content, setContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState(['twitter']);
  const [mediaFiles, setMediaFiles] = useState([]);
  const [isScheduling, setIsScheduling] = useState(false);

  // Modal states
  const [showSchedulingModal, setShowSchedulingModal] = useState(false);
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);
  const [showCampaignPanel, setShowCampaignPanel] = useState(false);

  // Campaign and targeting state
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [tags, setTags] = useState([]);
  const [audienceTargeting, setAudienceTargeting] = useState({
    segment: 'all',
    geography: 'global',
    ageMin: '',
    ageMax: '',
    interests: ''
  });
  const [abTesting, setAbTesting] = useState({
    enabled: false,
    variable: '',
    trafficSplit: 50,
    duration: 7,
    metric: 'engagement'
  });

  // User profile for preview
  const userProfile = {
    name: 'SocialFlow Marketing',
    username: 'socialflow_official',
    title: 'Marketing Team at SocialFlow',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
  };

  // Templates
  const templates = [
    {
      id: 1,
      name: 'Product Announcement',
      content: `🚀 Exciting news! We're thrilled to announce our latest product feature that will revolutionize how you manage your social media presence.\n\nKey benefits:\n✅ Streamlined workflow\n✅ Enhanced analytics\n✅ Better team collaboration\n\nLearn more: [link] #ProductLaunch #Innovation #SocialMedia`
    },
    {
      id: 2,
      name: 'Behind the Scenes',content: `Take a peek behind the curtain! 👀\n\nOur amazing team has been working hard to bring you the best social media management experience. Here's what goes into making the magic happen.\n\n#BehindTheScenes #TeamWork #CompanyCulture`
    },
    {
      id: 3,
      name: 'Customer Success Story',
      content: `💡 Customer Spotlight: How [Company Name] increased their social media engagement by 300% using our platform.\n\n"The results speak for themselves. Our team is more productive and our content performs better than ever."\n\n#CustomerSuccess #Testimonial #Results`
    },
    {
      id: 4,
      name: 'Industry Insight',
      content: `📊 Industry Insight: The latest trends in social media marketing show that authentic, value-driven content continues to outperform promotional posts.\n\nKey takeaways:\n• Focus on storytelling\n• Engage with your community\n• Provide genuine value\n\n#MarketingTips #SocialMediaTrends #ThoughtLeadership`
    },
    {
      id: 5,
      name: 'Event Promotion',
      content: `🎉 Join us at [Event Name]!\n\nWe'll be sharing insights on the future of social media marketing and demonstrating our latest features.\n\n📅 Date: [Date]\n📍 Location: [Location]\n🎟️ Register: [Link]\n\n#Event #Marketing #Networking`
    }
  ];

  // Hashtag suggestions
  const hashtags = [
    '#marketing', '#socialmedia', '#content', '#digital', '#brand', '#engagement',
    '#strategy', '#growth', '#analytics', '#campaign', '#trending', '#viral'
  ];

  // Handle platform selection
  const handlePlatformChange = (platformId, isSelected) => {
    if (isSelected) {
      setSelectedPlatforms([...selectedPlatforms, platformId]);
    } else {
      setSelectedPlatforms(selectedPlatforms?.filter(id => id !== platformId));
    }
  };

  // Handle media upload
  const handleMediaUpload = (files) => {
    const newFiles = files?.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file?.name,
      type: file?.type,
      size: (file?.size / 1024 / 1024)?.toFixed(2) + ' MB',
      preview: URL.createObjectURL(file)
    }));
    setMediaFiles([...mediaFiles, ...newFiles]);
  };

  // Handle media removal
  const handleMediaRemove = (index) => {
    const newFiles = [...mediaFiles];
    URL.revokeObjectURL(newFiles?.[index]?.preview);
    newFiles?.splice(index, 1);
    setMediaFiles(newFiles);
  };

  // Handle template selection
  const handleTemplateSelect = (template) => {
    setContent(template?.content);
  };

  // Handle hashtag addition
  const handleHashtagAdd = (hashtag) => {
    // This is handled in the CompositionPanel component
  };

  // Handle scheduling
  const handleSchedule = async (scheduleData) => {
    setIsScheduling(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock success
      console.log('Post scheduled:', {
        content,
        platforms: selectedPlatforms,
        media: mediaFiles,
        schedule: scheduleData,
        campaign: selectedCampaign,
        tags,
        targeting: audienceTargeting,
        abTest: abTesting?.enabled ? abTesting : null
      });
      
      // Reset form after successful scheduling
      setContent('');
      setMediaFiles([]);
      setSelectedPlatforms(['twitter']);
      setTags([]);
      setSelectedCampaign('');
      
      // Show success notification (in a real app, you'd use a toast/notification system)
      alert('Post scheduled successfully!');
      
    } catch (error) {
      console.error('Scheduling failed:', error);
      alert('Failed to schedule post. Please try again.');
    } finally {
      setIsScheduling(false);
    }
  };

  // Handle immediate posting
  const handlePostNow = async () => {
    if (selectedPlatforms?.length === 0 || !content?.trim()) {
      alert('Please select at least one platform and add content.');
      return;
    }

    setIsScheduling(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock success
      console.log('Post published:', {
        content,
        platforms: selectedPlatforms,
        media: mediaFiles,
        campaign: selectedCampaign,
        tags
      });
      
      // Reset form after successful posting
      setContent('');
      setMediaFiles([]);
      setSelectedPlatforms(['twitter']);
      setTags([]);
      setSelectedCampaign('');
      
      alert('Post published successfully!');
      
    } catch (error) {
      console.error('Publishing failed:', error);
      alert('Failed to publish post. Please try again.');
    } finally {
      setIsScheduling(false);
    }
  };

  // Handle media library selection
  const handleMediaLibrarySelect = (selectedMedia) => {
    const newFiles = selectedMedia?.map(media => ({
      id: media?.id,
      name: media?.name,
      type: media?.type,
      size: media?.size,
      preview: media?.url,
      isFromLibrary: true
    }));
    setMediaFiles([...mediaFiles, ...newFiles]);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 'Enter':
            e?.preventDefault();
            setShowSchedulingModal(true);
            break;
          case 'p':
            e?.preventDefault();
            // Preview functionality is always visible
            break;
          case 's':
            e?.preventDefault();
            // Save draft functionality
            console.log('Save draft shortcut');
            break;
          default:
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Cleanup media URLs on unmount
  useEffect(() => {
    return () => {
      mediaFiles?.forEach(file => {
        if (file?.preview && !file?.isFromLibrary) {
          URL.revokeObjectURL(file?.preview);
        }
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-semibold text-foreground">Content Composer</h1>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Users" size={16} />
                <span>Marketing Team</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMediaLibrary(true)}
                iconName="Image"
                iconPosition="left"
              >
                Media Library
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCampaignPanel(!showCampaignPanel)}
                iconName="Target"
                iconPosition="left"
              >
                Campaign & Targeting
              </Button>
              <div className="w-px h-6 bg-border"></div>
              <Button
                variant="outline"
                iconName="Save"
                iconPosition="left"
              >
                Save Draft
              </Button>
              <Button
                variant="default"
                onClick={() => setShowSchedulingModal(true)}
                iconName="Calendar"
                iconPosition="left"
                disabled={selectedPlatforms?.length === 0 || !content?.trim()}
              >
                Schedule
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-200px)]">
          {/* Composition Panel */}
          <div className="lg:col-span-7">
            <CompositionPanel
              content={content}
              onContentChange={setContent}
              selectedPlatforms={selectedPlatforms}
              onPlatformChange={handlePlatformChange}
              mediaFiles={mediaFiles}
              onMediaUpload={handleMediaUpload}
              onMediaRemove={handleMediaRemove}
              templates={templates}
              onTemplateSelect={handleTemplateSelect}
              hashtags={hashtags}
              onHashtagAdd={handleHashtagAdd}
              onSchedule={handlePostNow}
              isScheduling={isScheduling}
            />
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-5">
            <PreviewPanel
              content={content}
              selectedPlatforms={selectedPlatforms}
              mediaFiles={mediaFiles}
              userProfile={userProfile}
            />
          </div>
        </div>

        {/* Campaign & Targeting Panel */}
        {showCampaignPanel && (
          <div className="mt-6">
            <div className="bg-card border border-border rounded-lg">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="text-lg font-semibold text-foreground">Campaign & Targeting</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowCampaignPanel(false)}
                  iconName="X"
                />
              </div>
              <div className="p-6">
                <CampaignTagging
                  selectedCampaign={selectedCampaign}
                  onCampaignChange={setSelectedCampaign}
                  tags={tags}
                  onTagsChange={setTags}
                  audienceTargeting={audienceTargeting}
                  onAudienceChange={setAudienceTargeting}
                  abTesting={abTesting}
                  onAbTestingChange={setAbTesting}
                />
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Modals */}
      <SchedulingModal
        isOpen={showSchedulingModal}
        onClose={() => setShowSchedulingModal(false)}
        onSchedule={handleSchedule}
        selectedPlatforms={selectedPlatforms}
      />
      <MediaLibraryModal
        isOpen={showMediaLibrary}
        onClose={() => setShowMediaLibrary(false)}
        onSelectMedia={handleMediaLibrarySelect}
        selectedFiles={mediaFiles?.filter(f => f?.isFromLibrary)}
      />
      {/* Keyboard Shortcuts Help */}
      <div className="fixed bottom-4 right-4 z-40">
        <div className="bg-card border border-border rounded-lg p-3 text-xs text-muted-foreground elevation-2">
          <div className="font-medium mb-1">Keyboard Shortcuts:</div>
          <div>Ctrl+Enter: Schedule</div>
          <div>Ctrl+P: Preview</div>
          <div>Ctrl+S: Save Draft</div>
        </div>
      </div>
    </div>
  );
};

export default MultiPlatformContentComposer;