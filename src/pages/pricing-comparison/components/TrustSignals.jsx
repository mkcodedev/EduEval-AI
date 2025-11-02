import React from 'react';
import Icon from 'components/AppIcon';
import Image from 'components/AppImage';

const TrustSignals = () => {
  const certifications = [
  {
    name: "SOC 2 Type II",
    icon: "Shield",
    description: "Security & Privacy Certified"
  },
  {
    name: "FERPA Compliant",
    icon: "GraduationCap",
    description: "Educational Privacy Standards"
  },
  {
    name: "ISO 27001",
    icon: "Award",
    description: "Information Security Management"
  },
  {
    name: "GDPR Ready",
    icon: "Lock",
    description: "Data Protection Compliance"
  }];


  const testimonials = [
  {
    quote: "EduEval AI has transformed our grading process. We've reduced evaluation time by 80% while maintaining accuracy.",
    author: "Dr. Sarah Johnson",
    position: "Principal, Lincoln High School",
    avatar: "https://images.unsplash.com/photo-1637562772116-e01cda44fce8",
    avatarAlt: "Professional headshot of middle-aged woman with brown hair in navy blazer"
  },
  {
    quote: "The AI evaluation quality is impressive. Our teachers now focus on providing meaningful feedback rather than basic grading.",
    author: "Michael Chen",
    position: "Director, Excellence Coaching Center",
    avatar: "https://images.unsplash.com/photo-1699282022178-293b6658b45d",
    avatarAlt: "Professional headshot of Asian man with short black hair in white shirt"
  },
  {
    quote: "The analytics dashboard provides insights we never had before. Student performance tracking has never been easier.",
    author: "Prof. Emily Rodriguez",
    position: "Academic Coordinator, Metro University",
    avatar: "https://images.unsplash.com/photo-1654110951517-0307aed76b75",
    avatarAlt: "Professional headshot of Hispanic woman with long dark hair in blue blouse"
  }];


  return (
    <div className="space-y-12">
      {/* Security Certifications */}
      <div className="text-center">
        <h3 className="text-2xl font-heading font-bold text-foreground mb-8">
          Trusted by Educational Institutions Worldwide
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {certifications?.map((cert, index) =>
          <div key={index} className="flex flex-col items-center space-y-3 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name={cert?.icon} size={24} className="text-primary" />
              </div>
              <div className="text-center">
                <p className="font-medium text-foreground text-sm">
                  {cert?.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {cert?.description}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Customer Testimonials */}
      <div>
        <h3 className="text-2xl font-heading font-bold text-foreground text-center mb-8">
          What Our Customers Say
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials?.map((testimonial, index) =>
          <div key={index} className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-1 mb-4">
                {[...Array(5)]?.map((_, i) =>
              <Icon key={i} name="Star" size={16} className="text-warning fill-current" />
              )}
              </div>
              <blockquote className="text-muted-foreground mb-4 text-sm leading-relaxed">
                "{testimonial?.quote}"
              </blockquote>
              <div className="flex items-center space-x-3">
                <Image
                src={testimonial?.avatar}
                alt={testimonial?.avatarAlt}
                className="w-10 h-10 rounded-full object-cover" />

                <div>
                  <p className="font-medium text-foreground text-sm">
                    {testimonial?.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial?.position}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Statistics */}
      <div className="bg-primary/5 rounded-lg p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold text-primary mb-2">500+</p>
            <p className="text-sm text-muted-foreground">Schools & Centers</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary mb-2">2M+</p>
            <p className="text-sm text-muted-foreground">Exams Evaluated</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary mb-2">80%</p>
            <p className="text-sm text-muted-foreground">Time Saved</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary mb-2">99.2%</p>
            <p className="text-sm text-muted-foreground">Accuracy Rate</p>
          </div>
        </div>
      </div>
    </div>);

};

export default TrustSignals;