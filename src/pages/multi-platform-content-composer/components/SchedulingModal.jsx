import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SchedulingModal = ({ isOpen, onClose, onSchedule, selectedPlatforms }) => {
  const [scheduleType, setScheduleType] = useState('now');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [timezone, setTimezone] = useState('America/New_York');
  const [repeatSchedule, setRepeatSchedule] = useState(false);
  const [repeatFrequency, setRepeatFrequency] = useState('daily');
  const [repeatEndDate, setRepeatEndDate] = useState('');
  const [useOptimalTimes, setUseOptimalTimes] = useState(false);
  const [platformSpecificTimes, setPlatformSpecificTimes] = useState({});

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'UTC', label: 'UTC' },
    { value: 'Europe/London', label: 'London (GMT)' },
    { value: 'Europe/Paris', label: 'Paris (CET)' },
    { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
    { value: 'Asia/Shanghai', label: 'Shanghai (CST)' },
    { value: 'Australia/Sydney', label: 'Sydney (AEDT)' }
  ];

  const repeatOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'custom', label: 'Custom' }
  ];

  const optimalTimes = {
    twitter: { time: '09:00', label: '9:00 AM - Peak engagement' },
    facebook: { time: '13:00', label: '1:00 PM - Lunch break activity' },
    linkedin: { time: '08:00', label: '8:00 AM - Professional hours' },
    instagram: { time: '11:00', label: '11:00 AM - Visual content peak' }
  };

  const handleSchedule = () => {
    const scheduleData = {
      type: scheduleType,
      date: scheduledDate,
      time: scheduledTime,
      timezone,
      repeat: repeatSchedule,
      repeatFrequency: repeatSchedule ? repeatFrequency : null,
      repeatEndDate: repeatSchedule ? repeatEndDate : null,
      useOptimalTimes,
      platformSpecificTimes: useOptimalTimes ? optimalTimes : platformSpecificTimes
    };

    onSchedule(scheduleData);
    onClose();
  };

  const getCurrentDateTime = () => {
    const now = new Date();
    const date = now?.toISOString()?.split('T')?.[0];
    const time = now?.toTimeString()?.slice(0, 5);
    return { date, time };
  };

  const { date: currentDate, time: currentTime } = getCurrentDateTime();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto elevation-3">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Schedule Post</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
          />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Schedule Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">When to post</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                onClick={() => setScheduleType('now')}
                className={`p-4 border rounded-lg text-left transition-micro ${
                  scheduleType === 'now' ?'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Zap" size={16} />
                  <span className="font-medium">Post Now</span>
                </div>
                <p className="text-xs text-muted-foreground">Publish immediately</p>
              </button>

              <button
                onClick={() => setScheduleType('scheduled')}
                className={`p-4 border rounded-lg text-left transition-micro ${
                  scheduleType === 'scheduled' ?'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Calendar" size={16} />
                  <span className="font-medium">Schedule</span>
                </div>
                <p className="text-xs text-muted-foreground">Choose date & time</p>
              </button>

              <button
                onClick={() => setScheduleType('optimal')}
                className={`p-4 border rounded-lg text-left transition-micro ${
                  scheduleType === 'optimal' ?'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="TrendingUp" size={16} />
                  <span className="font-medium">Optimal Time</span>
                </div>
                <p className="text-xs text-muted-foreground">AI-suggested timing</p>
              </button>
            </div>
          </div>

          {/* Scheduled Date & Time */}
          {scheduleType === 'scheduled' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Date"
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e?.target?.value)}
                min={currentDate}
                required
              />
              <Input
                label="Time"
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e?.target?.value)}
                required
              />
            </div>
          )}

          {/* Timezone */}
          {(scheduleType === 'scheduled' || scheduleType === 'optimal') && (
            <Select
              label="Timezone"
              options={timezoneOptions}
              value={timezone}
              onChange={setTimezone}
              searchable
            />
          )}

          {/* Optimal Times Display */}
          {scheduleType === 'optimal' && (
            <div className="bg-muted p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Clock" size={16} className="text-primary" />
                <span className="font-medium text-foreground">Recommended posting times</span>
              </div>
              <div className="space-y-2">
                {selectedPlatforms?.map(platform => {
                  const optimal = optimalTimes?.[platform];
                  return optimal ? (
                    <div key={platform} className="flex items-center justify-between text-sm">
                      <span className="capitalize text-foreground">{platform}</span>
                      <span className="text-muted-foreground">{optimal?.label}</span>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}

          {/* Use Optimal Times Checkbox */}
          {scheduleType === 'scheduled' && (
            <div className="flex items-start space-x-2">
              <Checkbox
                checked={useOptimalTimes}
                onChange={(e) => setUseOptimalTimes(e?.target?.checked)}
              />
              <div>
                <label className="text-sm font-medium text-foreground">Use platform-specific optimal times</label>
                <p className="text-xs text-muted-foreground">
                  Post at different times for each platform based on audience activity
                </p>
              </div>
            </div>
          )}

          {/* Repeat Schedule */}
          <div className="border-t border-border pt-6">
            <div className="flex items-start space-x-2 mb-4">
              <Checkbox
                checked={repeatSchedule}
                onChange={(e) => setRepeatSchedule(e?.target?.checked)}
              />
              <div>
                <label className="text-sm font-medium text-foreground">Repeat this post</label>
                <p className="text-xs text-muted-foreground">
                  Schedule recurring posts with the same content
                </p>
              </div>
            </div>

            {repeatSchedule && (
              <div className="ml-6 space-y-4">
                <Select
                  label="Frequency"
                  options={repeatOptions}
                  value={repeatFrequency}
                  onChange={setRepeatFrequency}
                />

                <Input
                  label="End Date"
                  type="date"
                  value={repeatEndDate}
                  onChange={(e) => setRepeatEndDate(e?.target?.value)}
                  min={scheduledDate || currentDate}
                  description="Leave empty for indefinite repeat"
                />
              </div>
            )}
          </div>

          {/* Platform-specific Settings */}
          {selectedPlatforms?.length > 1 && scheduleType !== 'now' && (
            <div className="border-t border-border pt-6">
              <h3 className="text-sm font-medium text-foreground mb-4">Platform-specific settings</h3>
              <div className="space-y-3">
                {selectedPlatforms?.map(platform => (
                  <div key={platform} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Icon name={platform === 'twitter' ? 'Twitter' : platform === 'facebook' ? 'Facebook' : platform === 'linkedin' ? 'Linkedin' : 'Instagram'} size={16} />
                      <span className="capitalize text-foreground">{platform}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {useOptimalTimes && optimalTimes?.[platform] 
                        ? optimalTimes?.[platform]?.time 
                        : scheduledTime || 'Same as main schedule'
                      }
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Preview */}
          <div className="bg-muted p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Info" size={16} className="text-primary" />
              <span className="font-medium text-foreground">Schedule Summary</span>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <div>
                <strong>Type:</strong> {scheduleType === 'now' ? 'Immediate' : scheduleType === 'scheduled' ? 'Scheduled' : 'Optimal Time'}
              </div>
              {scheduleType !== 'now' && (
                <>
                  <div>
                    <strong>Date:</strong> {scheduledDate || 'Not set'}
                  </div>
                  <div>
                    <strong>Time:</strong> {scheduledTime || 'Not set'} ({timezone})
                  </div>
                </>
              )}
              <div>
                <strong>Platforms:</strong> {selectedPlatforms?.join(', ')}
              </div>
              {repeatSchedule && (
                <div>
                  <strong>Repeat:</strong> {repeatFrequency} {repeatEndDate ? `until ${repeatEndDate}` : '(indefinite)'}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              iconName="Save"
              iconPosition="left"
            >
              Save Draft
            </Button>
            <Button
              variant="default"
              onClick={handleSchedule}
              iconName={scheduleType === 'now' ? 'Send' : 'Calendar'}
              iconPosition="left"
              disabled={
                scheduleType === 'scheduled' && (!scheduledDate || !scheduledTime)
              }
            >
              {scheduleType === 'now' ? 'Post Now' : 'Schedule Post'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulingModal;