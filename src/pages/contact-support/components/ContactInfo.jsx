import React from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: 'Phone',
      title: 'Phone Support',
      description: 'Speak directly with our education specialists',
      value: '+9874561234',
      action: 'tel:+9874561234',
      actionText: 'Call Now'
    },
    {
      icon: 'Mail',
      title: 'Email Support',
      description: 'Get detailed responses to your questions',
      value: 'support@edueval.ai',
      action: 'mailto:support@edueval.ai',
      actionText: 'Send Email'
    },
    {
      icon: 'Calendar',
      title: 'Schedule Demo',
      description: 'Book a personalized product demonstration',
      value: '30-minute session',
      action: '#',
      actionText: 'Book Demo'
    }
  ];

  const supportHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM EST' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM EST' },
    { day: 'Sunday', hours: 'Closed' }
  ];

  return (
    <div className="space-y-6">
      {/* Contact Methods */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Contact Methods
        </h3>
        <div className="space-y-4">
          {contactMethods?.map((method, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 rounded-md hover:bg-muted transition-smooth">
              <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center flex-shrink-0">
                <Icon name={method?.icon} size={20} color="white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground">
                  {method?.title}
                </h4>
                <p className="text-xs text-muted-foreground mb-2">
                  {method?.description}
                </p>
                <p className="text-sm font-medium text-foreground mb-2">
                  {method?.value}
                </p>
                <Button
                  variant="outline"
                  size="xs"
                  asChild
                >
                  <a href={method?.action}>
                    {method?.actionText}
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Support Hours */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Support Hours
        </h3>
        <div className="space-y-3">
          {supportHours?.map((schedule, index) => (
            <div key={index} className="flex justify-between items-center py-2">
              <span className="text-sm text-muted-foreground">
                {schedule?.day}
              </span>
              <span className="text-sm font-medium text-foreground">
                {schedule?.hours}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-muted rounded-md">
          <p className="text-xs text-muted-foreground">
            <Icon name="Clock" size={14} className="inline mr-1" />
            Response time: Within 24 hours during business days
          </p>
        </div>
      </div>
      {/* Company Information */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Company Information
        </h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Icon name="MapPin" size={16} className="text-muted-foreground mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Headquarters</p>
              <p className="text-sm text-muted-foreground">
                Laxmi Nagar<br />
                Mathura<br />
                Uttar Pradesh, 281001<br />
                India
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Icon name="Building2" size={16} className="text-muted-foreground mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Founded</p>
              <p className="text-sm text-muted-foreground">
                2025 - Serving 500+ educational institutions
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Icon name="Shield" size={16} className="text-muted-foreground mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Compliance</p>
              <p className="text-sm text-muted-foreground">
                FERPA Compliant • SOC 2 Type II • GDPR Ready
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Emergency Contact */}
      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={16} className="text-warning mt-1 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Critical System Issues
            </p>
            <p className="text-xs text-muted-foreground mb-2">
              For urgent technical problems affecting active evaluations
            </p>
            <Button variant="outline" size="xs" asChild>
              <a href="tel:+9874561234">
                Emergency: +9874561234
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;