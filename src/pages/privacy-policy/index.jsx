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

const PrivacyPolicy = () => {
  const lastUpdated = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Privacy Policy - EduEval AI</title>
        <meta name="description" content="Read the EduEval AI Privacy Policy to understand how we collect, use, and protect your data." />
      </Helmet>
      <ContextSwitcher isAuthenticated={false} />
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: {lastUpdated}</p>

          <Section title="Overview">
            <p>
              This Privacy Policy explains how EduEval AI ("we", "our", or "us") collects, uses, and safeguards personal information when you use our platform. By using our services, you agree to the practices described here.
            </p>
          </Section>

          <Section title="Information We Collect">
            <ul>
              <li>Account information (name, email, role, organization)</li>
              <li>Content you upload (e.g., PDF exam files) and related metadata</li>
              <li>Usage data and device information for diagnostics and security</li>
            </ul>
          </Section>

          <Section title="How We Use Information">
            <ul>
              <li>To provide and improve AI-assisted evaluation features</li>
              <li>To support authentication, authorization, and account management</li>
              <li>To secure our services, prevent abuse, and comply with legal obligations</li>
              <li>To communicate service updates and support responses</li>
            </ul>
          </Section>

          <Section title="Data Processing & Retention">
            <p>
              Uploaded documents and derived outputs are processed to deliver evaluation functionality. We retain data only as long as necessary for the stated purposes or as required by law. Organizations may request deletion in accordance with applicable regulations.
            </p>
          </Section>

          <Section title="Security">
            <p>
              We apply industry-standard security controls, including encryption in transit and at rest, access control, and audit logging. No system is 100% secure; we continuously improve our safeguards.
            </p>
          </Section>

          <Section title="Children’s Privacy">
            <p>
              Our services are intended for use by organizations and their authorized users. Where student data is processed, it is done under the direction of the organization and in accordance with applicable laws.
            </p>
          </Section>

          <Section title="Your Rights">
            <p>
              Depending on your jurisdiction, you may have rights to access, correct, or delete personal information. Contact us to exercise these rights through your organization or directly at privacy@edueval.ai.
            </p>
          </Section>

          <Section title="Third-Party Services">
            <p>
              We may use third-party processors (e.g., hosting, authentication, analytics). These providers process data on our behalf under contractual obligations and security requirements.
            </p>
          </Section>

          <Section title="International Transfers">
            <p>
              Your information may be processed in countries other than your own. We implement appropriate safeguards consistent with applicable data protection laws.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              For privacy questions or requests, contact us at privacy@edueval.ai or via the Contact Support page.
            </p>
          </Section>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
