import React from 'react';
import { Link } from 'react-router-dom';
import Icon from 'components/AppIcon';

const AuthHeader = ({ activeTab }) => {
  const getHeaderContent = () => {
    if (activeTab === 'login') {
      return {
        title: 'Welcome back',
        subtitle: 'Sign in to continue to your institution dashboard',
        highlight: 'Streamline your evaluation process'
      };
    }
    
    return {
      title: 'Create your account',
      subtitle: 'Set up access for your university or exam‑conducting organization',
      highlight: 'Get started with AI‑assisted evaluation'
    };
  };

  const content = getHeaderContent();

  return (
    <div className="text-center mb-8">
      <Link to="/home-landing" className="inline-flex items-center space-x-2 mb-6">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <Icon name="GraduationCap" size={24} color="white" />
        </div>
        <span className="text-2xl font-heading font-bold text-foreground">
          EduEval AI
        </span>
      </Link>
      <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
        {content?.title}
      </h1>
      <p className="text-muted-foreground mb-4">
        {content?.subtitle}
      </p>
      <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 rounded-full">
        <Icon name="Sparkles" size={16} className="text-accent" />
        <span className="text-sm font-medium text-accent">
          {content?.highlight}
        </span>
      </div>
    </div>
  );
};

export default AuthHeader;