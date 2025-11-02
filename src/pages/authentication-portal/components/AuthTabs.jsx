import React from 'react';
import Button from 'components/ui/Button';

const AuthTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'login', label: 'Sign In' },
    { id: 'register', label: 'Sign Up' }
  ];

  const handleKeyDown = (e) => {
    const currentIndex = tabs.findIndex(t => t.id === activeTab);
    if (e.key === 'ArrowRight') {
      const next = (currentIndex + 1) % tabs.length;
      onTabChange(tabs[next].id);
    }
    if (e.key === 'ArrowLeft') {
      const prev = (currentIndex - 1 + tabs.length) % tabs.length;
      onTabChange(tabs[prev].id);
    }
  };

  return (
    <div role="tablist" aria-label="Authentication options" className="flex bg-muted rounded-lg p-1 mb-6">
      {tabs?.map((tab) => (
        <Button
          key={tab?.id}
          role="tab"
          aria-selected={activeTab === tab?.id}
          aria-controls={`panel-${tab?.id}`}
          onKeyDown={handleKeyDown}
          id={tab?.id}
          variant={activeTab === tab?.id ? 'default' : 'ghost'}
          onClick={() => onTabChange(tab?.id)}
          className="flex-1 focus-visible:ring-offset-0"
        >
          {tab?.label}
        </Button>
      ))}
    </div>
  );
};

export default AuthTabs;