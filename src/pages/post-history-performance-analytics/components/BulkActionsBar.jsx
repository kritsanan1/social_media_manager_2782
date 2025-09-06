import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActionsBar = ({ selectedCount, onBulkAction, onClearSelection }) => {
  const [selectedAction, setSelectedAction] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmationAction, setConfirmationAction] = useState(null);

  const bulkActions = [
    { value: '', label: 'Select action...' },
    { value: 'delete', label: 'Delete Posts', icon: 'Trash2', variant: 'destructive' },
    { value: 'archive', label: 'Archive Posts', icon: 'Archive' },
    { value: 'repost', label: 'Repost Content', icon: 'Repeat' },
    { value: 'reassign', label: 'Reassign Campaign', icon: 'FolderOpen' },
    { value: 'export', label: 'Export Selected', icon: 'Download' },
    { value: 'duplicate', label: 'Duplicate Posts', icon: 'Copy' }
  ];

  const handleActionSelect = (action) => {
    setSelectedAction(action);
    
    const actionConfig = bulkActions?.find(a => a?.value === action);
    if (actionConfig && ['delete', 'archive']?.includes(action)) {
      setConfirmationAction(actionConfig);
      setShowConfirmation(true);
    } else if (action) {
      onBulkAction(action);
      setSelectedAction('');
    }
  };

  const handleConfirmAction = () => {
    if (confirmationAction) {
      onBulkAction(confirmationAction?.value);
      setShowConfirmation(false);
      setConfirmationAction(null);
      setSelectedAction('');
    }
  };

  const handleCancelAction = () => {
    setShowConfirmation(false);
    setConfirmationAction(null);
    setSelectedAction('');
  };

  if (selectedCount === 0) return null;

  return (
    <>
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-card border border-border rounded-lg elevation-3 p-4 min-w-96">
          <div className="flex items-center justify-between space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-primary-foreground">
                  {selectedCount}
                </span>
              </div>
              <span className="text-sm font-medium text-foreground">
                {selectedCount} post{selectedCount !== 1 ? 's' : ''} selected
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <div className="w-48">
                <Select
                  options={bulkActions}
                  value={selectedAction}
                  onChange={handleActionSelect}
                  placeholder="Choose action..."
                />
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={onClearSelection}
                iconName="X"
                iconSize={16}
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-border">
            <span className="text-xs text-muted-foreground mr-2">Quick actions:</span>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleActionSelect('export')}
              iconName="Download"
              iconSize={14}
            >
              Export
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleActionSelect('duplicate')}
              iconName="Copy"
              iconSize={14}
            >
              Duplicate
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleActionSelect('repost')}
              iconName="Repeat"
              iconSize={14}
            >
              Repost
            </Button>

            <div className="border-l border-border h-4 mx-2"></div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleActionSelect('archive')}
              iconName="Archive"
              iconSize={14}
            >
              Archive
            </Button>

            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleActionSelect('delete')}
              iconName="Trash2"
              iconSize={14}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100">
          <div className="bg-card rounded-lg border border-border p-6 max-w-md w-full mx-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                confirmationAction?.variant === 'destructive' ? 'bg-error/10' : 'bg-warning/10'
              }`}>
                <Icon 
                  name={confirmationAction?.icon || 'AlertTriangle'} 
                  size={20} 
                  className={confirmationAction?.variant === 'destructive' ? 'text-error' : 'text-warning'}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Confirm {confirmationAction?.label}
                </h3>
                <p className="text-sm text-muted-foreground">
                  This action cannot be undone
                </p>
              </div>
            </div>

            <p className="text-sm text-foreground mb-6">
              Are you sure you want to {confirmationAction?.label?.toLowerCase()} {selectedCount} selected post{selectedCount !== 1 ? 's' : ''}?
              {confirmationAction?.value === 'delete' && (
                <span className="block mt-2 text-error font-medium">
                  This will permanently remove the posts and all associated analytics data.
                </span>
              )}
            </p>

            <div className="flex justify-end space-x-3">
              <Button
                variant="ghost"
                onClick={handleCancelAction}
              >
                Cancel
              </Button>
              <Button
                variant={confirmationAction?.variant || 'default'}
                onClick={handleConfirmAction}
                iconName={confirmationAction?.icon}
                iconSize={16}
              >
                {confirmationAction?.label}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BulkActionsBar;