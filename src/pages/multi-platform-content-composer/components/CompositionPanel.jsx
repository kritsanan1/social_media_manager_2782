import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const CompositionPanel = ({ 
  content, 
  onContentChange, 
  selectedPlatforms, 
  onPlatformChange, 
  mediaFiles, 
  onMediaUpload, 
  onMediaRemove,
  templates,
  onTemplateSelect,
  hashtags,
  onHashtagAdd,
  onSchedule,
  isScheduling 
}) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showHashtagSuggestions, setShowHashtagSuggestions] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const platforms = [
    { id: 'twitter', name: 'Twitter', icon: 'Twitter', color: 'text-blue-500', maxChars: 280 },
    { id: 'facebook', name: 'Facebook', icon: 'Facebook', color: 'text-blue-600', maxChars: 63206 },
    { id: 'linkedin', name: 'LinkedIn', icon: 'Linkedin', color: 'text-blue-700', maxChars: 3000 },
    { id: 'instagram', name: 'Instagram', icon: 'Instagram', color: 'text-pink-500', maxChars: 2200 }
  ];

  const emojis = ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗', '🤔', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬', '🙄', '😯', '😦', '😧', '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '🤐', '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕'];

  const suggestedHashtags = [
    '#marketing', '#socialmedia', '#content', '#digital', '#brand', '#engagement',
    '#strategy', '#growth', '#analytics', '#campaign', '#trending', '#viral',
    '#business', '#entrepreneur', '#startup', '#innovation', '#technology', '#success'
  ];

  const handleFileUpload = (event) => {
    const files = Array.from(event?.target?.files);
    onMediaUpload(files);
  };

  const handleEmojiClick = (emoji) => {
    const textarea = textareaRef?.current;
    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const newContent = content?.substring(0, start) + emoji + content?.substring(end);
    onContentChange(newContent);
    
    // Reset cursor position
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + emoji?.length;
      textarea?.focus();
    }, 0);
    
    setShowEmojiPicker(false);
  };

  const handleHashtagClick = (hashtag) => {
    const newContent = content + (content?.endsWith(' ') || content === '' ? '' : ' ') + hashtag + ' ';
    onContentChange(newContent);
    onHashtagAdd(hashtag);
    setShowHashtagSuggestions(false);
  };

  const insertAtCursor = (text) => {
    const textarea = textareaRef?.current;
    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const newContent = content?.substring(0, start) + text + content?.substring(end);
    onContentChange(newContent);
    
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + text?.length;
      textarea?.focus();
    }, 0);
  };

  const formatText = (format) => {
    const textarea = textareaRef?.current;
    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const selectedText = content?.substring(start, end);
    
    if (selectedText) {
      let formattedText = selectedText;
      switch (format) {
        case 'bold':
          formattedText = `**${selectedText}**`;
          break;
        case 'italic':
          formattedText = `*${selectedText}*`;
          break;
        case 'link':
          formattedText = `[${selectedText}](url)`;
          break;
        default:
          break;
      }
      
      const newContent = content?.substring(0, start) + formattedText + content?.substring(end);
      onContentChange(newContent);
    }
  };

  const getCharacterCount = () => {
    if (selectedPlatforms?.length === 0) return { current: content?.length, max: 280 };
    
    const activePlatform = platforms?.find(p => selectedPlatforms?.includes(p?.id));
    return {
      current: content?.length,
      max: activePlatform ? activePlatform?.maxChars : 280
    };
  };

  const charCount = getCharacterCount();
  const isOverLimit = charCount?.current > charCount?.max;

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Compose Post</h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowTemplates(!showTemplates)}
            iconName="FileText"
            iconPosition="left"
          >
            Templates
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef?.current?.click()}
            iconName="Upload"
            iconPosition="left"
          >
            Upload Media
          </Button>
        </div>
      </div>
      {/* Platform Selection */}
      <div className="p-4 border-b border-border">
        <label className="block text-sm font-medium text-foreground mb-3">Select Platforms</label>
        <div className="grid grid-cols-2 gap-3">
          {platforms?.map((platform) => (
            <div key={platform?.id} className="flex items-center space-x-2">
              <Checkbox
                checked={selectedPlatforms?.includes(platform?.id)}
                onChange={(e) => onPlatformChange(platform?.id, e?.target?.checked)}
              />
              <Icon name={platform?.icon} size={16} className={platform?.color} />
              <span className="text-sm text-foreground">{platform?.name}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Templates Dropdown */}
      {showTemplates && (
        <div className="p-4 border-b border-border bg-muted">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">Quick Templates</label>
            <div className="grid gap-2">
              {templates?.map((template) => (
                <button
                  key={template?.id}
                  onClick={() => {
                    onTemplateSelect(template);
                    setShowTemplates(false);
                  }}
                  className="text-left p-2 rounded-md hover:bg-background border border-border transition-micro"
                >
                  <div className="font-medium text-sm text-foreground">{template?.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{template?.content}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Composition Area */}
      <div className="flex-1 p-4">
        {/* Formatting Toolbar */}
        <div className="flex items-center justify-between mb-4 p-2 bg-muted rounded-lg">
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => formatText('bold')}
              iconName="Bold"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => formatText('italic')}
              iconName="Italic"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => formatText('link')}
              iconName="Link"
            />
            <div className="w-px h-6 bg-border mx-2"></div>
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                iconName="Smile"
              />
              {showEmojiPicker && (
                <div className="absolute top-full left-0 mt-2 p-3 bg-popover border border-border rounded-lg elevation-2 z-10 w-64">
                  <div className="grid grid-cols-8 gap-1 max-h-32 overflow-y-auto">
                    {emojis?.map((emoji, index) => (
                      <button
                        key={index}
                        onClick={() => handleEmojiClick(emoji)}
                        className="p-1 hover:bg-muted rounded text-lg transition-micro"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHashtagSuggestions(!showHashtagSuggestions)}
                iconName="Hash"
              />
              {showHashtagSuggestions && (
                <div className="absolute top-full left-0 mt-2 p-3 bg-popover border border-border rounded-lg elevation-2 z-10 w-48">
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-muted-foreground mb-2">Suggested Hashtags</div>
                    {suggestedHashtags?.map((hashtag) => (
                      <button
                        key={hashtag}
                        onClick={() => handleHashtagClick(hashtag)}
                        className="block w-full text-left px-2 py-1 text-sm hover:bg-muted rounded transition-micro"
                      >
                        {hashtag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className={`text-sm ${isOverLimit ? 'text-error' : 'text-muted-foreground'}`}>
              {charCount?.current}/{charCount?.max}
            </span>
          </div>
        </div>

        {/* Text Editor */}
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => onContentChange(e?.target?.value)}
          placeholder="What's happening? Share your thoughts..."
          className="w-full h-64 p-4 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground placeholder:text-muted-foreground"
        />

        {/* Media Preview */}
        {mediaFiles?.length > 0 && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-foreground mb-2">Attached Media</label>
            <div className="grid grid-cols-3 gap-2">
              {mediaFiles?.map((file, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                    {file?.type?.startsWith('image/') ? (
                      <img
                        src={file?.preview}
                        alt={file?.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Icon name="File" size={24} className="text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => onMediaRemove(index)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-error text-error-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-micro"
                  >
                    <Icon name="X" size={12} />
                  </button>
                  <div className="mt-1 text-xs text-muted-foreground truncate">{file?.name}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Actions */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Save"
              iconPosition="left"
            >
              Save Draft
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Eye"
              iconPosition="left"
            >
              Preview
            </Button>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              iconName="Calendar"
              iconPosition="left"
            >
              Schedule
            </Button>
            <Button
              variant="default"
              loading={isScheduling}
              iconName="Send"
              iconPosition="left"
              onClick={onSchedule}
              disabled={selectedPlatforms?.length === 0 || !content?.trim() || isOverLimit}
            >
              Post Now
            </Button>
          </div>
        </div>
      </div>
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,video/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
};

export default CompositionPanel;