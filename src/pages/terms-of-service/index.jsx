import React from 'react';
import { Helmet } from 'react-helmet';
import ContextSwitcher from 'components/ui/ContextSwitcher';

const Section = ({ title, children }) => (
  <section className="mb-8">
    <h2 className="text-xl font-heading font-semibold text-foreground mb-3">{title}</h2>
    <div className="prose prose-slate max-w-none text-muted-foreground">
      {children}
    </div>
  </section>
);

const TermsOfService = () => {
  const lastUpdated = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Terms of Service - EduEval AI</title>
        <meta name="description" content="Read the EduEval AI Terms of Service to understand your rights and responsibilities when using our platform." />
      </Helmet>
      <ContextSwitcher isAuthenticated={false} />
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: {lastUpdated}</p>

          <Section title="Acceptance of Terms">
            <p>
              By accessing or using EduEval AI, you agree to be bound by these Terms of Service. If you do not agree, do not use the platform.
            </p>
          </Section>

          <Section title="Accounts & Roles">
            <ul>
              <li>You are responsible for maintaining the confidentiality of your credentials.</li>
              <li>You must provide accurate information and keep it up to date.</li>
              <li>Use of the platform must comply with your organization’s policies and applicable laws.</li>
            </ul>
          </Section>

          <Section title="Permitted Use">
            <p>
              You may use the services to upload exam materials, perform AI-assisted evaluations, and manage results with human verification. You may not reverse engineer, abuse, or disrupt the service.
            </p>
          </Section>

          <Section title="Content & Ownership">
            <p>
              You retain ownership of content you upload. You grant us a limited license to process that content solely to provide and improve the services.
            </p>
          </Section>

          <Section title="Privacy & Data Protection">
            <p>
              Our handling of personal data is described in the Privacy Policy. By using the platform, you consent to such processing in accordance with applicable law.
            </p>
          </Section>

          <Section title="Service Availability">
            <p>
              We aim for high availability but do not guarantee uninterrupted service. Planned maintenance and unforeseen incidents may occur.
            </p>
          </Section>

          <Section title="Disclaimer & Limitation of Liability">
            <p>
              The services are provided "as is" and "as available". To the maximum extent permitted by law, we disclaim warranties and limit liability for indirect or consequential damages.
            </p>
          </Section>

          <Section title="Termination">
            <p>
              We may suspend or terminate access for violations of these terms or suspected misuse. You may stop using the services at any time.
            </p>
          </Section>

          <Section title="Changes to Terms">
            <p>
              We may update these terms from time to time. Continued use after changes constitutes acceptance of the new terms.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about these terms? Contact us at legal@edueval.ai or through the Contact Support page.
            </p>
          </Section>
        </div>
      </main>
    </div>
  );
};

export default TermsOfService;
