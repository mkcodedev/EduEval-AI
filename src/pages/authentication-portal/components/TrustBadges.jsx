import React from 'react';
import Icon from 'components/AppIcon';

const TrustBadges = () => {
  const badges = [
    {
      icon: 'Shield',
      title: 'FERPA Compliant',
      description: 'Student privacy protected'
    },
    {
      icon: 'Lock',
      title: 'SSL Encrypted',
      description: 'Secure data transmission'
    },
    {
      icon: 'Award',
      title: 'SOC 2 Certified',
      description: 'Enterprise security standards'
    },
    {
      icon: 'Users',
      title: 'Trusted by institutions',
      description: 'Universities, exam boards, and more'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <h3 className="text-sm font-medium text-foreground mb-4 text-center">
        Trusted & Secure Platform
      </h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {badges?.map((badge, index) => (
          <div key={index} className="text-center">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Icon name={badge?.icon} size={20} className="text-primary" />
            </div>
            <p className="text-xs font-medium text-foreground">{badge?.title}</p>
            <p className="text-xs text-muted-foreground mt-1">{badge?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustBadges;