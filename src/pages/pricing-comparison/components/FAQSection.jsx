import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does the AI evaluation work?",
      answer: `Our AI uses advanced natural language processing to analyze student answers against standard answer keys. It evaluates content accuracy, completeness, and understanding while providing detailed feedback. The system achieves 99.2% accuracy and includes teacher verification for quality assurance.`
    },
    {
      question: "What file formats are supported?",
      answer: `We support PDF files for exam uploads. Our OCR technology can process handwritten and typed text, including mathematical equations and diagrams. Files up to 50MB are supported in the Premium plan.`
    },
    {
      question: "Can I upgrade or downgrade my plan anytime?",
      answer: `Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at the next billing cycle. We'll prorate charges accordingly and provide seamless data migration.`
    },
    {
      question: "Is my data secure and private?",
      answer: `Absolutely. We're SOC 2 Type II certified and FERPA compliant. All data is encrypted in transit and at rest. We never share student information and provide complete data control to educational institutions.`
    },
    {
      question: "Do you offer training and support?",
      answer: `Premium users get comprehensive onboarding, training sessions, and priority support. We provide video tutorials, documentation, and dedicated account management for larger institutions.`
    },
    {
      question: "What happens to my data if I cancel?",
      answer: `You can export all your data before cancellation. We provide a 30-day grace period to download evaluations, reports, and student records. After that, data is securely deleted according to our retention policy.`
    },
    {
      question: "Can I integrate EduEval AI with our existing systems?",
      answer: `Premium plans include API access and webhook support for seamless integration with Learning Management Systems (LMS), Student Information Systems (SIS), and other educational tools.`
    },
    {
      question: "Is there a free trial available?",
      answer: `Yes! Our Freemium plan allows you to evaluate up to 10 PDFs monthly with full access to core features. No credit card required to get started.`
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-2xl font-heading font-bold text-foreground text-center">
          Frequently Asked Questions
        </h3>
        <p className="text-muted-foreground text-center mt-2">
          Everything you need to know about EduEval AI
        </p>
      </div>
      <div className="divide-y divide-border">
        {faqs?.map((faq, index) => (
          <div key={index} className="p-6">
            <button
              onClick={() => toggleFAQ(index)}
              className="flex items-center justify-between w-full text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-md"
            >
              <h4 className="text-lg font-medium text-foreground pr-4">
                {faq?.question}
              </h4>
              <Icon
                name={openIndex === index ? "ChevronUp" : "ChevronDown"}
                size={20}
                className="text-muted-foreground flex-shrink-0 transition-transform duration-200"
              />
            </button>
            
            {openIndex === index && (
              <div className="mt-4 pr-8">
                <p className="text-muted-foreground leading-relaxed">
                  {faq?.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="px-6 py-4 bg-muted/30 border-t border-border text-center">
        <p className="text-muted-foreground mb-3">
          Still have questions? We're here to help.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            <Icon name="Mail" size={16} className="mr-2" />
            Email Support
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            <Icon name="MessageCircle" size={16} className="mr-2" />
            Live Chat
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            <Icon name="Calendar" size={16} className="mr-2" />
            Schedule Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;