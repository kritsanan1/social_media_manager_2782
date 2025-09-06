import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const EmergencyAccess = ({ isVisible, onClose, onEmergencyLogin }) => {
  const [emergencyCode, setEmergencyCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmergencyLogin = async (e) => {
    e?.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Mock emergency code validation
      if (emergencyCode === 'EMERGENCY-2025-RECOVERY') {
        await onEmergencyLogin(emergencyCode);
        onClose();
      } else {
        setError('Invalid emergency access code. Please contact system administrator.');
      }
    } catch (err) {
      setError('Emergency access failed. Please try again or contact support.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={20} className="text-warning" />
            <h3 className="text-lg font-semibold text-foreground">Emergency Access</h3>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <Icon name="X" size={16} />
          </Button>
        </div>

        <div className="mb-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="Shield" size={16} className="text-warning mt-0.5" />
            <div>
              <div className="text-sm font-medium text-foreground">Security Notice</div>
              <div className="text-xs text-muted-foreground mt-1">
                Emergency access is logged and monitored. Use only when normal authentication methods are unavailable.
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleEmergencyLogin} className="space-y-4">
          <Input
            label="Emergency Access Code"
            type="password"
            placeholder="Enter emergency recovery code"
            value={emergencyCode}
            onChange={(e) => setEmergencyCode(e?.target?.value)}
            error={error}
            required
          />

          <div className="text-xs text-muted-foreground">
            Emergency codes are provided by system administrators and are valid for single use only.
          </div>

          <div className="flex space-x-3">
            <Button
              type="submit"
              variant="warning"
              loading={isLoading}
              disabled={!emergencyCode?.trim()}
              fullWidth
            >
              Access System
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
          </div>
        </form>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="text-xs text-muted-foreground text-center">
            For emergency access codes, contact:<br />
            IT Support: +1 (555) 123-4567<br />
            Email: emergency@company.com
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyAccess;