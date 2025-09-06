import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TaxonomySidebar = ({ 
  folders, 
  tags, 
  smartCollections, 
  selectedFolder, 
  selectedTags, 
  onFolderSelect, 
  onTagToggle,
  onSmartCollectionSelect 
}) => {
  const [expandedFolders, setExpandedFolders] = useState(['root']);
  const [activeSection, setActiveSection] = useState('folders');

  const toggleFolder = (folderId) => {
    setExpandedFolders(prev => 
      prev?.includes(folderId) 
        ? prev?.filter(id => id !== folderId)
        : [...prev, folderId]
    );
  };

  const renderFolder = (folder, level = 0) => {
    const isExpanded = expandedFolders?.includes(folder?.id);
    const isSelected = selectedFolder === folder?.id;
    const hasChildren = folder?.children && folder?.children?.length > 0;

    return (
      <div key={folder?.id}>
        <div
          className={`flex items-center px-3 py-2 text-sm cursor-pointer transition-micro hover:bg-muted rounded-md ${
            isSelected ? 'bg-primary text-primary-foreground' : 'text-foreground'
          }`}
          style={{ paddingLeft: `${12 + level * 16}px` }}
          onClick={() => onFolderSelect(folder?.id)}
        >
          {hasChildren && (
            <button
              onClick={(e) => {
                e?.stopPropagation();
                toggleFolder(folder?.id);
              }}
              className="mr-1 p-0.5 hover:bg-muted-foreground/20 rounded"
            >
              <Icon 
                name={isExpanded ? "ChevronDown" : "ChevronRight"} 
                size={14} 
              />
            </button>
          )}
          <Icon name={folder?.icon} size={16} className="mr-2" />
          <span className="flex-1">{folder?.name}</span>
          <span className="text-xs text-muted-foreground ml-2">
            {folder?.count}
          </span>
        </div>
        {hasChildren && isExpanded && (
          <div>
            {folder?.children?.map(child => renderFolder(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-card border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground mb-3">Media Library</h2>
        <div className="flex space-x-1">
          {[
            { id: 'folders', label: 'Folders', icon: 'Folder' },
            { id: 'tags', label: 'Tags', icon: 'Tag' },
            { id: 'collections', label: 'Smart', icon: 'Sparkles' }
          ]?.map(section => (
            <button
              key={section?.id}
              onClick={() => setActiveSection(section?.id)}
              className={`flex items-center px-3 py-1.5 text-xs font-medium rounded-md transition-micro ${
                activeSection === section?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={section?.icon} size={12} className="mr-1" />
              {section?.label}
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeSection === 'folders' && (
          <div className="space-y-1">
            {folders?.map(folder => renderFolder(folder))}
          </div>
        )}

        {activeSection === 'tags' && (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {tags?.map(tag => (
                <button
                  key={tag?.id}
                  onClick={() => onTagToggle(tag?.id)}
                  className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full transition-micro ${
                    selectedTags?.includes(tag?.id)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted-foreground/20'
                  }`}
                >
                  {tag?.name}
                  <span className="ml-1 text-xs opacity-70">
                    {tag?.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'collections' && (
          <div className="space-y-1">
            {smartCollections?.map(collection => (
              <button
                key={collection?.id}
                onClick={() => onSmartCollectionSelect(collection?.id)}
                className="w-full flex items-center px-3 py-2 text-sm text-left hover:bg-muted rounded-md transition-micro"
              >
                <Icon name={collection?.icon} size={16} className="mr-2 text-accent" />
                <div className="flex-1">
                  <div className="font-medium text-foreground">{collection?.name}</div>
                  <div className="text-xs text-muted-foreground">{collection?.description}</div>
                </div>
                <span className="text-xs text-muted-foreground ml-2">
                  {collection?.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Actions */}
      <div className="p-4 border-t border-border space-y-2">
        <Button variant="outline" size="sm" className="w-full">
          <Icon name="FolderPlus" size={14} className="mr-2" />
          New Folder
        </Button>
        <Button variant="ghost" size="sm" className="w-full">
          <Icon name="Settings" size={14} className="mr-2" />
          Manage Tags
        </Button>
      </div>
    </div>
  );
};

export default TaxonomySidebar;