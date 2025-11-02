import React from 'react';
import { Helmet } from 'react-helmet';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import PricingPreviewSection from './components/PricingPreviewSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';

const HomeLanding = () => {
  return (
    <>
      <Helmet>
        <title>EduEval AI - Transform Exam Grading with AI-Powered Evaluation</title>
        <meta name="description" content="Automate exam evaluation for schools and coaching centers. Save 80% grading time with AI-powered PDF evaluation, teacher verification, and detailed analytics. Start free today." />
        <meta name="keywords" content="AI exam grading, automated evaluation, school management, PDF grading, educational technology, exam automation" />
        <meta property="og:title" content="EduEval AI - AI-Powered Exam Evaluation Platform" />
        <meta property="og:description" content="Transform your exam grading process with AI. 80% time savings, 99.5% accuracy, and seamless teacher verification workflow." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/home-landing" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <ContextSwitcher isAuthenticated={false} />
        
        <main className="pt-16">
          <HeroSection />
          <FeaturesSection />
          <HowItWorksSection />
          <PricingPreviewSection />
          <TestimonialsSection />
          <CTASection />
        </main>

        {/* Footer */}
  <footer className="bg-[#0f172a] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                    <span className="text-white font-bold text-sm">E</span>
                  </div>
                  <span className="text-xl font-heading font-semibold">EduEval AI</span>
                </div>
                <p className="text-slate-300 mb-4 max-w-md">
                  Transforming education through AI-powered exam evaluation. Helping schools and coaching centers save time while improving accuracy.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">
                    <span className="sr-only">Twitter</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  </a>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">
                    <span className="sr-only">LinkedIn</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Product</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Features</a></li>
                  <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Pricing</a></li>
                  <li><a href="#" className="text-slate-300 hover:text-white transition-colors">API</a></li>
                  <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Security</a></li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Support</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Documentation</a></li>
                  <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Help Center</a></li>
                  <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Contact Us</a></li>
                  <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Status</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-slate-400 text-sm">
                © {new Date()?.getFullYear()} EduEval AI. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="/privacy-policy" className="text-slate-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
                <a href="/terms-of-service" className="text-slate-400 hover:text-white text-sm transition-colors">Terms of Service</a>
                <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default HomeLanding;