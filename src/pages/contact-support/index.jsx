import React from 'react';
import { Helmet } from 'react-helmet';
import ContextSwitcher from 'components/ui/ContextSwitcher';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';
import FAQSection from './components/FAQSection';
import TeamSection from './components/TeamSection';

const ContactSupport = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact Support - EduEval AI | Get Help & Schedule Demo</title>
        <meta 
          name="description" 
          content="Contact EduEval AI for support, demos, and questions. Multiple contact methods, FAQ section, and expert team ready to help transform your evaluation process." 
        />
        <meta name="keywords" content="contact support, demo, help, EduEval AI, education technology" />
      </Helmet>
      <ContextSwitcher isAuthenticated={false} />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                We're Here to Help
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Get the support you need to transform your evaluation process with AI-powered automation. 
                Our education specialists are ready to answer your questions and guide your implementation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90 transition-smooth"
                >
                  Send Us a Message
                </a>
                <a
                  href="tel:+15551234567"
                  className="inline-flex items-center justify-center px-6 py-3 border border-border text-base font-medium rounded-md text-foreground bg-card hover:bg-muted transition-smooth"
                >
                  Call: +9874561234
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Form - Takes up 2 columns on large screens */}
              <div id="contact-form" className="lg:col-span-2">
                <ContactForm />
              </div>

              {/* Contact Information - Takes up 1 column */}
              <div className="space-y-8">
                <ContactInfo />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FAQSection />
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <TeamSection />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Evaluation Process?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Join 500+ educational institutions already saving time and improving accuracy with EduEval AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/authentication-portal"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-white hover:bg-gray-50 transition-smooth"
              >
                Start Free Trial
              </a>
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-base font-medium rounded-md text-white hover:bg-white/10 transition-smooth"
              >
                Schedule Demo
              </a>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-[#0f172a] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <span className="text-xl font-bold text-white">EduEval AI</span>
              </div>
              <p className="text-slate-300 mb-4 max-w-md">
                Revolutionizing education through AI-powered exam evaluation. 
                Saving time, improving accuracy, and enhancing learning outcomes.
              </p>
              <p className="text-sm text-slate-400">
                © {new Date()?.getFullYear()} EduEval AI. All rights reserved.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="/home-landing" className="text-sm text-slate-300 hover:text-white transition-smooth">Home</a></li>
                <li><a href="/pricing-comparison" className="text-sm text-slate-300 hover:text-white transition-smooth">Pricing</a></li>
                <li><a href="/authentication-portal" className="text-sm text-slate-300 hover:text-white transition-smooth">Sign In</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-slate-300 hover:text-white transition-smooth">Help Center</a></li>
                <li><a href="#" className="text-sm text-slate-300 hover:text-white transition-smooth">Documentation</a></li>
                <li><a href="/privacy-policy" className="text-sm text-slate-300 hover:text-white transition-smooth">Privacy Policy</a></li>
                <li><a href="/terms-of-service" className="text-sm text-slate-300 hover:text-white transition-smooth">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactSupport;