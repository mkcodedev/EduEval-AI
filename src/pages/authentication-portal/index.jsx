import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import AuthHeader from './components/AuthHeader';
import AuthTabs from './components/AuthTabs';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import SocialLogin from './components/SocialLogin';
import TrustBadges from './components/TrustBadges';
import Icon from 'components/AppIcon';
import Image from 'components/AppImage';
import AuthRedirector from './components/AuthRedirector';

const AuthenticationPortal = () => {
  const [activeTab, setActiveTab] = useState('login');

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <ContextSwitcher isAuthenticated={false} />
      
  <div className="pt-24 min-h-screen flex">
        {/* Left Side - Hero Section (Hidden on mobile) */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
          
          <div className="relative z-10 flex flex-col justify-start px-12 xl:px-16">
            <div className="max-w-md">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <Icon name="GraduationCap" size={28} color="white" />
                </div>
                <span className="text-2xl font-heading font-bold text-foreground">
                  EduEval AI
                </span>
              </div>
              
              <h2 className="text-4xl font-heading font-bold text-foreground mb-6 leading-tight">
                Transform Exam Evaluation with AI
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Save 80% of grading time with our intelligent PDF evaluation system. 
                Automated assessment with teacher verification ensures accuracy and efficiency.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} color="white" />
                  </div>
                  <span className="text-foreground">AI-powered PDF analysis & annotation</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} color="white" />
                  </div>
                  <span className="text-foreground">Multi-role dashboard system</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} color="white" />
                  </div>
                  <span className="text-foreground">Real-time evaluation tracking</span>
                </div>
              </div>
              
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border/50">
                <div className="flex items-center space-x-4 mb-4">
                  <Image
                    src="https://images.unsplash.com/photo-1723607528434-21cde67167c4"
                    alt="Professional headshot of male teacher with glasses and button-down shirt"
                    className="w-12 h-12 rounded-full object-cover" />

                  <div>
                    <p className="font-medium text-foreground">Dr. Sarah Johnson</p>
                    <p className="text-sm text-muted-foreground">Principal, Greenwood High</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground italic">
                  "EduEval AI has revolutionized our assessment process. What used to take hours 
                  now takes minutes, and the accuracy is remarkable."
                </p>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-20 right-20 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-32 w-24 h-24 bg-accent/10 rounded-full blur-2xl"></div>
        </div>
        
        {/* Right Side - Authentication Form */}
  <div className="w-full lg:w-1/2 flex items-start justify-center p-6 lg:p-12">
          <div className="w-full max-w-md">
            <AuthRedirector />
            <AuthHeader activeTab={activeTab} />
            
            <div className="bg-card rounded-xl shadow-card border border-border p-6 lg:p-8">
              <AuthTabs activeTab={activeTab} onTabChange={setActiveTab} />
              
              {activeTab === 'login' ? <LoginForm /> : <RegisterForm />}
              
              <SocialLogin />
              
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  {activeTab === 'login' ? "Don't have an account? " : "Already have an account? "}
                  <button
                    onClick={() => setActiveTab(activeTab === 'login' ? 'register' : 'login')}
                    className="text-primary hover:text-primary/80 font-medium transition-smooth">

                    {activeTab === 'login' ? 'Sign up' : 'Sign in'}
                  </button>
                </p>
              </div>
            </div>
            
            <TrustBadges />
            
            <div className="mt-8 text-center">
              <Link
                to="/home-landing"
                className="inline-flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-smooth">

                <Icon name="ArrowLeft" size={16} />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>);

};

export default AuthenticationPortal;