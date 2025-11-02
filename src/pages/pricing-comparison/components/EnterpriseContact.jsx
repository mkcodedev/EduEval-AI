import React, { useState } from 'react';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Select from 'components/ui/Select';
import Icon from 'components/AppIcon';

const EnterpriseContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    organizationType: '',
    studentsCount: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const organizationTypes = [
    { value: 'school', label: 'K-12 School' },
    { value: 'university', label: 'University/College' },
    { value: 'coaching', label: 'Coaching Center' },
    { value: 'district', label: 'School District' },
    { value: 'other', label: 'Other Educational Institution' }
  ];

  const studentCounts = [
    { value: '100-500', label: '100-500 students' },
    { value: '500-1000', label: '500-1,000 students' },
    { value: '1000-5000', label: '1,000-5,000 students' },
    { value: '5000+', label: '5,000+ students' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Enterprise contact form submitted:', formData);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      organization: '',
      organizationType: '',
      studentsCount: '',
      message: ''
    });
  };

  const enterpriseFeatures = [
    "Custom pricing based on your needs",
    "Dedicated account manager",
    "Priority implementation support",
    "Custom integrations and API access",
    "Advanced security and compliance",
    "Unlimited users and evaluations",
    "Custom training and onboarding",
    "24/7 phone and email support"
  ];

  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg p-8">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Enterprise Benefits */}
        <div>
          <div className="mb-6">
            <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
              Enterprise Solutions
            </h3>
            <p className="text-muted-foreground">
              Custom solutions for large educational institutions with advanced needs and compliance requirements.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {enterpriseFeatures?.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-0.5">
                  <Icon name="Check" size={16} className="text-success" />
                </div>
                <span className="text-sm text-foreground">{feature}</span>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-lg p-6 border border-border">
            <h4 className="font-semibold text-foreground mb-3">
              Trusted by Leading Institutions
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div>
                <Icon name="GraduationCap" size={16} className="inline mr-2 text-primary" />
                500+ Schools
              </div>
              <div>
                <Icon name="Users" size={16} className="inline mr-2 text-primary" />
                50,000+ Teachers
              </div>
              <div>
                <Icon name="FileText" size={16} className="inline mr-2 text-primary" />
                2M+ Evaluations
              </div>
              <div>
                <Icon name="Globe" size={16} className="inline mr-2 text-primary" />
                25+ Countries
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h4 className="text-xl font-heading font-semibold text-foreground mb-4">
            Get Custom Pricing
          </h4>
          <p className="text-muted-foreground mb-6">
            Tell us about your institution and we'll create a tailored solution for your needs.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              value={formData?.name}
              onChange={(e) => handleInputChange('name', e?.target?.value)}
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your work email"
              value={formData?.email}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              required
            />

            <Input
              label="Organization Name"
              type="text"
              placeholder="Enter your institution name"
              value={formData?.organization}
              onChange={(e) => handleInputChange('organization', e?.target?.value)}
              required
            />

            <Select
              label="Organization Type"
              placeholder="Select organization type"
              options={organizationTypes}
              value={formData?.organizationType}
              onChange={(value) => handleInputChange('organizationType', value)}
              required
            />

            <Select
              label="Number of Students"
              placeholder="Select student count range"
              options={studentCounts}
              value={formData?.studentsCount}
              onChange={(value) => handleInputChange('studentsCount', value)}
              required
            />

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Additional Requirements
              </label>
              <textarea
                placeholder="Tell us about your specific needs, integration requirements, or questions..."
                value={formData?.message}
                onChange={(e) => handleInputChange('message', e?.target?.value)}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none text-sm"
              />
            </div>

            <Button
              type="submit"
              variant="default"
              fullWidth
              loading={isSubmitting}
              iconName="Send"
              iconPosition="right"
            >
              {isSubmitting ? 'Sending Request...' : 'Get Custom Quote'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              Our team will respond within 24 hours with a custom proposal tailored to your institution's needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseContact;