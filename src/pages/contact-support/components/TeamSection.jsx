import React from 'react';
import Image from 'components/AppImage';
import Icon from 'components/AppIcon';

const TeamSection = () => {
  const teamMembers = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    role: "Chief Technology Officer",
    image: "https://images.unsplash.com/photo-1668049221564-862149a48e10",
    alt: "Professional headshot of Asian woman with shoulder-length black hair in navy blazer smiling at camera",
    expertise: "AI & Machine Learning",
    experience: "15+ years in EdTech"
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Head of Customer Success",
    image: "https://images.unsplash.com/photo-1734434570358-21badf4ba1c6",
    alt: "Professional headshot of Hispanic man with short dark hair in light blue shirt smiling confidently",
    expertise: "Educational Implementation",
    experience: "12+ years in Education"
  },
  {
    id: 3,
    name: "Dr. Emily Watson",
    role: "Director of Product",
    image: "https://images.unsplash.com/photo-1624484631620-9e53e4aed980",
    alt: "Professional headshot of Caucasian woman with blonde hair in white blouse smiling warmly",
    expertise: "Product Strategy",
    experience: "10+ years in SaaS"
  },
  {
    id: 4,
    name: "James Thompson",
    role: "Lead Solutions Engineer",
    image: "https://images.unsplash.com/photo-1718392372853-fa38c8ff37c8",
    alt: "Professional headshot of Caucasian man with brown hair in dark suit jacket smiling professionally",
    expertise: "Technical Integration",
    experience: "8+ years in Enterprise Software"
  }];


  const achievements = [
  {
    icon: 'Award',
    title: '500+ Schools',
    description: 'Successfully implemented across educational institutions'
  },
  {
    icon: 'Users',
    title: '50,000+ Teachers',
    description: 'Actively using our platform for evaluation'
  },
  {
    icon: 'Clock',
    title: '2M+ Hours',
    description: 'Saved in manual grading time'
  },
  {
    icon: 'TrendingUp',
    title: '95% Satisfaction',
    description: 'Customer satisfaction rate'
  }];


  return (
    <div className="space-y-8">
      {/* Team Introduction */}
      <div className="bg-card rounded-lg border border-border p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Meet Our Team
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our experienced team combines deep educational expertise with cutting-edge technology 
            to revolutionize how institutions evaluate student performance.
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {teamMembers?.map((member) =>
          <div key={member?.id} className="text-center">
              <div className="relative mb-4">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-border">
                  <Image
                  src={member?.image}
                  alt={member?.alt}
                  className="w-full h-full object-cover" />

                </div>
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">
                {member?.name}
              </h3>
              <p className="text-xs text-primary font-medium mb-2">
                {member?.role}
              </p>
              <p className="text-xs text-muted-foreground mb-1">
                {member?.expertise}
              </p>
              <p className="text-xs text-muted-foreground">
                {member?.experience}
              </p>
            </div>
          )}
        </div>

        {/* Company Values */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
            Our Commitment to Education
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4">
              <Icon name="Target" size={24} className="text-primary mx-auto mb-2" />
              <h4 className="text-sm font-medium text-foreground mb-1">Accuracy First</h4>
              <p className="text-xs text-muted-foreground">
                Ensuring precise evaluation with human oversight
              </p>
            </div>
            <div className="p-4">
              <Icon name="Shield" size={24} className="text-primary mx-auto mb-2" />
              <h4 className="text-sm font-medium text-foreground mb-1">Privacy Protected</h4>
              <p className="text-xs text-muted-foreground">
                FERPA compliant with enterprise-grade security
              </p>
            </div>
            <div className="p-4">
              <Icon name="Heart" size={24} className="text-primary mx-auto mb-2" />
              <h4 className="text-sm font-medium text-foreground mb-1">Education Focused</h4>
              <p className="text-xs text-muted-foreground">
                Built by educators, for educators
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Achievements */}
      <div className="bg-card rounded-lg border border-border p-8">
        <h3 className="text-lg font-semibold text-foreground mb-6 text-center">
          Our Impact in Numbers
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements?.map((achievement, index) =>
          <div key={index} className="text-center">
              <div className="w-12 h-12 bg-primary rounded-md flex items-center justify-center mx-auto mb-3">
                <Icon name={achievement?.icon} size={20} color="white" />
              </div>
              <h4 className="text-lg font-bold text-foreground mb-1">
                {achievement?.title}
              </h4>
              <p className="text-xs text-muted-foreground">
                {achievement?.description}
              </p>
            </div>
          )}
        </div>
      </div>
      {/* Testimonial */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <Icon name="Quote" size={20} color="white" />
          </div>
          <div>
            <blockquote className="text-sm text-foreground mb-3">
              "EduEval AI has transformed our evaluation process. What used to take our teachers 
              hours now takes minutes, and the accuracy has actually improved with the AI assistance."
            </blockquote>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1714974528889-d51109fb6ae9"
                  alt="Professional headshot of middle-aged Caucasian man with gray hair in dark suit smiling confidently"
                  className="w-full h-full object-cover" />

              </div>
              <div>
                <p className="text-xs font-medium text-foreground">
                  Dr. Robert Martinez
                </p>
                <p className="text-xs text-muted-foreground">
                  Principal, Lincoln High School
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

};

export default TeamSection;