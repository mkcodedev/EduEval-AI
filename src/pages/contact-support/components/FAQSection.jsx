import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const FAQSection = () => {
  const [openItems, setOpenItems] = useState(new Set());

  const faqData = [
    {
      category: 'Getting Started',
      questions: [
        {
          id: 'setup-1',
          question: 'How quickly can we implement EduEval AI in our institution?',
          answer: `Implementation typically takes 2-4 weeks depending on your institution size and requirements.\n\nWeek 1: Account setup, user training, and initial configuration\nWeek 2-3: Pilot testing with select teachers and classes\nWeek 4: Full deployment and ongoing support\n\nOur dedicated implementation team provides step-by-step guidance throughout the process.`
        },
        {
          id: 'setup-2',
          question: 'What file formats do you support for exam uploads?',
          answer: `We support all major PDF formats including:\n\n• Standard PDF documents (text-based and scanned)\n• Multi-page exam papers\n• Answer sheets with handwritten responses\n• Mixed content (text, diagrams, mathematical equations)\n\nMaximum file size: 50MB per document\nBatch upload: Up to 100 files simultaneously`
        },
        {
          id: 'setup-3',
          question: 'Do you provide training for teachers and administrators?',
          answer: `Yes, we provide comprehensive training including:\n\n• Live onboarding sessions for administrators\n• Interactive workshops for teachers\n• Video tutorials and documentation\n• Ongoing support during the first month\n• Best practices guides for AI evaluation\n\nTraining is included in all paid plans at no additional cost.`
        }
      ]
    },
    {
      category: 'Pricing & Plans',
      questions: [
        {
          id: 'pricing-1',
          question: 'What\'s included in the free plan?',
          answer: `Our free plan includes:\n\n• 10 PDF evaluations per month\n• Basic AI evaluation features\n• Standard teacher verification tools\n• Email support\n• Access to core dashboard features\n\nPerfect for small coaching centers or individual teachers to test our platform.`
        },
        {
          id: 'pricing-2',
          question: 'Can we upgrade or downgrade our plan anytime?',
          answer: `Yes, you can change your plan at any time:\n\n• Upgrades take effect immediately\n• Downgrades take effect at the next billing cycle\n• No cancellation fees or long-term contracts\n• Prorated billing for mid-cycle changes\n• Data retention for 90 days after downgrade`
        },
        {
          id: 'pricing-3',
          question: 'Do you offer discounts for educational institutions?',
          answer: `Yes, we offer special pricing for educational institutions:\n\n• 20% discount for public schools\n• 15% discount for non-profit organizations\n• Volume discounts for 500+ students\n• Annual payment discounts (2 months free)\n• Custom enterprise pricing for large districts\n\nContact our sales team for a personalized quote.`
        }
      ]
    },
    {
      category: 'Security & Privacy',
      questions: [
        {
          id: 'security-1',
          question: 'How do you ensure student data privacy and security?',
          answer: `We take data security seriously with multiple layers of protection:\n\n• FERPA compliant data handling\n• SOC 2 Type II certified infrastructure\n• End-to-end encryption for all data\n• Regular security audits and penetration testing\n• GDPR compliance for international users\n• Role-based access controls\n\nStudent data is never used for AI training or shared with third parties.`
        },
        {
          id: 'security-2',
          question: 'Where is our data stored and can we control it?',
          answer: `Data storage and control options:\n\n• Primary servers in US (AWS/Google Cloud)\n• Optional data residency in EU or other regions\n• Automated daily backups with 30-day retention\n• Data export tools for institutional backup\n• Right to data deletion upon request\n• Transparent data processing logs\n\nEnterprise customers can request specific geographic data storage.`
        }
      ]
    },
    {
      category: 'Technical Support',
      questions: [
        {
          id: 'tech-1',
          question: 'What technical requirements do we need?',
          answer: `Minimal technical requirements:\n\n• Modern web browser (Chrome, Firefox, Safari, Edge)\n• Stable internet connection (minimum 5 Mbps)\n• PDF viewing capability\n• No software installation required\n• Mobile-responsive design for tablets\n\nOur platform is cloud-based and works on any device with internet access.`
        },
        {
          id: 'tech-2',
          question: 'How accurate is the AI evaluation system?',
          answer: `Our AI evaluation system achieves:\n\n• 85-92% accuracy on objective questions\n• 75-85% accuracy on subjective responses\n• Continuous improvement through teacher feedback\n• Subject-specific optimization\n• Custom marking schemes support\n\nTeacher verification ensures 100% final accuracy before grade release.`
        },
        {
          id: 'tech-3',
          question: 'What happens if the AI makes an error?',
          answer: `Our quality assurance process includes:\n\n• Mandatory teacher review for all evaluations\n• Easy correction tools for AI mistakes\n• Feedback loop to improve AI accuracy\n• Detailed audit trail of all changes\n• Escalation system for complex cases\n\nTeachers have full control over final grades and can override any AI decision.`
        }
      ]
    }
  ];

  const toggleItem = (itemId) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems?.has(itemId)) {
      newOpenItems?.delete(itemId);
    } else {
      newOpenItems?.add(itemId);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground">
          Find answers to common questions about EduEval AI implementation, pricing, and features.
        </p>
      </div>
      <div className="space-y-6">
        {faqData?.map((category, categoryIndex) => (
          <div key={categoryIndex}>
            <h3 className="text-lg font-medium text-foreground mb-4 pb-2 border-b border-border">
              {category?.category}
            </h3>
            <div className="space-y-3">
              {category?.questions?.map((item) => (
                <div key={item?.id} className="border border-border rounded-md">
                  <button
                    onClick={() => toggleItem(item?.id)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-muted transition-smooth"
                  >
                    <span className="text-sm font-medium text-foreground pr-4">
                      {item?.question}
                    </span>
                    <Icon
                      name={openItems?.has(item?.id) ? "ChevronUp" : "ChevronDown"}
                      size={16}
                      className="text-muted-foreground flex-shrink-0"
                    />
                  </button>
                  {openItems?.has(item?.id) && (
                    <div className="px-4 pb-4">
                      <div className="text-sm text-muted-foreground whitespace-pre-line">
                        {item?.answer}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-muted rounded-md">
        <div className="flex items-start space-x-3">
          <Icon name="HelpCircle" size={16} className="text-primary mt-1 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">
              Still have questions?
            </p>
            <p className="text-xs text-muted-foreground">
              Can't find what you're looking for? Our support team is here to help with any specific questions about your implementation needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;