import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const badges = [
    {
      id: 1,
      name: "SOC 2 Type II",
      icon: "Shield",
      description: "Security & Availability"
    },
    {
      id: 2,
      name: "ISO 27001",
      icon: "Award",
      description: "Information Security"
    },
    {
      id: 3,
      name: "GDPR Compliant",
      icon: "Lock",
      description: "Data Protection"
    }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-8 pt-6 border-t border-border">
      {badges?.map((badge) => (
        <div
          key={badge?.id}
          className="flex items-center space-x-2 px-3 py-2 bg-muted rounded-lg"
        >
          <Icon name={badge?.icon} size={16} className="text-success" />
          <div className="text-center">
            <div className="text-xs font-medium text-foreground">{badge?.name}</div>
            <div className="text-xs text-muted-foreground">{badge?.description}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SecurityBadges;