import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import PricingCard from './components/PricingCard';
import FeatureComparisonTable from './components/FeatureComparisonTable';
import TrustSignals from './components/TrustSignals';
import FAQSection from './components/FAQSection';
import EnterpriseContact from './components/EnterpriseContact';

const PricingComparison = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const pricingPlans = [
    {
      name: 'Freemium',
      price: '$0',
      period: '/month',
      description: 'Perfect for small schools and individual teachers getting started with AI evaluation.',
      features: [
        { text: '10 PDF evaluations per month', included: true },
        { text: 'Basic AI grading and feedback', included: true },
        { text: 'Up to 3 teachers', included: true },
        { text: 'Up to 50 students', included: true },
        { text: 'Email support', included: true },
        { text: 'Basic performance reports', included: true },
        { text: 'Batch processing', included: false },
        { text: 'Advanced analytics', included: false },
        { text: 'API access', included: false },
        { text: 'Priority support', included: false }
      ],
      cta: 'Start Free',
      badge: null
    },
    {
      name: 'Premium',
      price: billingPeriod === 'monthly' ? '$49' : '$39',
      period: billingPeriod === 'monthly' ? '/month' : '/month (billed annually)',
      description: 'Comprehensive solution for schools and coaching centers with advanced evaluation needs.',
      features: [
        { text: 'Unlimited PDF evaluations', included: true },
        { text: 'Advanced AI grading with detailed feedback', included: true },
        { text: 'Unlimited teachers and students', included: true },
        { text: 'Batch processing capabilities', included: true },
        { text: 'Advanced analytics dashboard', included: true },
        { text: 'Custom marking schemes', included: true },
        { text: 'Data export (CSV/PDF)', included: true },
        { text: 'API access and webhooks', included: true },
        { text: 'Priority email and phone support', included: true },
        { text: 'Training sessions included', included: true }
      ],
      cta: 'Start Premium Trial',
      badge: 'Most Popular'
    }
  ];

  const handleSelectPlan = (plan) => {
    if (plan?.name === 'Freemium') {
      // Redirect to sign up
      window.location.href = '/authentication-portal';
    } else {
      // Simulate Stripe checkout
      console.log(`Redirecting to Stripe checkout for ${plan?.name} plan`);
      // In real implementation: window.location.href = stripeCheckoutUrl;
    }
  };

  return (
    <>
      <Helmet>
        <title>Pricing Plans - EduEval AI | Choose Your Perfect Plan</title>
        <meta name="description" content="Compare EduEval AI pricing plans. Start free with 10 evaluations per month or upgrade to Premium for unlimited AI-powered exam grading and advanced features." />
        <meta name="keywords" content="EduEval AI pricing, exam evaluation software cost, AI grading plans, educational technology pricing" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <ContextSwitcher isAuthenticated={false} />
        
        <main className="pt-16">
          {/* Hero Section */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
                Choose Your Perfect Plan
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Start free and scale as you grow. Our flexible pricing adapts to your institution's needs with transparent, education-focused solutions.
              </p>

              {/* Billing Toggle */}
              <div className="flex items-center justify-center space-x-4 mb-12">
                <span className={`text-sm font-medium ${billingPeriod === 'monthly' ? 'text-foreground' : 'text-muted-foreground'}`}>
                  Monthly
                </span>
                <button
                  onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                    billingPeriod === 'annual' ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      billingPeriod === 'annual' ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className={`text-sm font-medium ${billingPeriod === 'annual' ? 'text-foreground' : 'text-muted-foreground'}`}>
                  Annual
                </span>
                {billingPeriod === 'annual' && (
                  <span className="bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
                    Save 20%
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Pricing Cards */}
          <section className="py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {pricingPlans?.map((plan) => (
                  <PricingCard
                    key={plan?.name}
                    plan={plan}
                    isPopular={plan?.badge === 'Most Popular'}
                    onSelectPlan={handleSelectPlan}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Feature Comparison Table */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                  Compare All Features
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  See exactly what's included in each plan to make the best decision for your educational institution.
                </p>
              </div>
              <FeatureComparisonTable />
            </div>
          </section>

          {/* Trust Signals */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
            <div className="max-w-6xl mx-auto">
              <TrustSignals />
            </div>
          </section>

          {/* Enterprise Contact */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <EnterpriseContact />
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
            <div className="max-w-4xl mx-auto">
              <FAQSection />
            </div>
          </section>

          {/* Final CTA */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-8 md:p-12">
                <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                  Ready to Transform Your Grading Process?
                </h2>
                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join hundreds of educational institutions already saving time and improving accuracy with AI-powered evaluation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="default" size="lg" asChild>
                    <Link to="/authentication-portal">
                      Start Free Today
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" iconName="Calendar" iconPosition="left">
                    Schedule Demo
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  No credit card required • 30-day money-back guarantee • Cancel anytime
                </p>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
  <footer className="bg-[#0f172a] text-white py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <Link to="/home-landing" className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                    <Icon name="GraduationCap" size={20} color="white" />
                  </div>
                  <span className="text-xl font-heading font-semibold text-white">
                    EduEval AI
                  </span>
                </Link>
                <p className="text-slate-300 mb-4 max-w-md">
                  Revolutionizing exam evaluation with AI-powered grading that saves time, increases accuracy, and improves learning outcomes.
                </p>
                <div className="flex space-x-4">
                  <Icon name="Twitter" size={20} className="text-slate-400 hover:text-white cursor-pointer transition-colors" />
                  <Icon name="Linkedin" size={20} className="text-slate-400 hover:text-white cursor-pointer transition-colors" />
                  <Icon name="Mail" size={20} className="text-slate-400 hover:text-white cursor-pointer transition-colors" />
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-white mb-4">Product</h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li><Link to="/home-landing" className="hover:text-white transition-colors">Features</Link></li>
                  <li><Link to="/pricing-comparison" className="hover:text-white transition-colors">Pricing</Link></li>
                  <li><a href="#" className="hover:text-white transition-colors">API Documentation</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-white mb-4">Support</h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li><Link to="/contact-support" className="hover:text-white transition-colors">Contact Us</Link></li>
                  <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                  <li><a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-400">
              <p>&copy; {new Date()?.getFullYear()} EduEval AI. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default PricingComparison;