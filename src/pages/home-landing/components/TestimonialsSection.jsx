import React from 'react';
import { motion } from 'framer-motion';
import Icon from 'components/AppIcon';

const TestimonialsSection = () => {
  const testimonials = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    role: "Principal",
    institution: "Greenwood High School",
    location: "California, USA",
    avatar: "https://images.unsplash.com/photo-1734456611474-13245d164868",
    avatarAlt: "Professional headshot of middle-aged woman with brown hair in navy blazer smiling at camera",
    content: "EduEval AI has revolutionized our examination process. We've reduced grading time by 75% while maintaining the highest accuracy standards. Our teachers now have more time for personalized student support.",
    rating: 5,
    metrics: {
      timeSaved: "75%",
      accuracy: "99.2%",
      satisfaction: "Excellent"
    }
  },
  {
    id: 2,
    name: "Prof. Michael Chen",
    role: "Academic Director",
    institution: "Elite Coaching Center",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1676989880361-091e12efc056",
    avatarAlt: "Professional headshot of Asian man with glasses in dark suit jacket smiling confidently",
    content: "The AI evaluation quality is outstanding. It catches nuances in student answers that we sometimes miss. The teacher verification process is seamless, and our students love the detailed feedback.",
    rating: 5,
    metrics: {
      timeSaved: "80%",
      accuracy: "99.5%",
      satisfaction: "Outstanding"
    }
  },
  {
    id: 3,
    name: "Ms. Jennifer Rodriguez",
    role: "Mathematics Teacher",
    institution: "Lincoln Middle School",
    location: "Texas, USA",
    avatar: "https://images.unsplash.com/photo-1733875332103-d05a6beaa6b4",
    avatarAlt: "Professional headshot of Hispanic woman with long dark hair in white blouse smiling warmly",
    content: "As a teacher with 15 years of experience, I was skeptical about AI grading. EduEval AI proved me wrong. It's incredibly accurate and helps me provide better feedback to my students.",
    rating: 5,
    metrics: {
      timeSaved: "70%",
      accuracy: "98.8%",
      satisfaction: "Highly Satisfied"
    }
  },
  {
    id: 4,
    name: "Dr. Robert Thompson",
    role: "Superintendent",
    institution: "Metro School District",
    location: "Florida, USA",
    avatar: "https://images.unsplash.com/photo-1714974528889-d51109fb6ae9",
    avatarAlt: "Professional headshot of middle-aged man with gray hair in navy suit and tie looking confident",
    content: "Implementing EduEval AI across our district has been transformative. The consistency in grading and detailed analytics help us identify learning gaps and improve our curriculum effectively.",
    rating: 5,
    metrics: {
      timeSaved: "85%",
      accuracy: "99.7%",
      satisfaction: "Exceptional"
    }
  }];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) =>
    <Icon
      key={index}
      name="Star"
      size={16}
      className={index < rating ? "text-yellow-400 fill-current" : "text-gray-300"} />

    );
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12">

          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Trusted by Educational Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            See how schools and coaching centers worldwide are transforming their evaluation process with EduEval AI.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8">

          {testimonials?.map((testimonial) =>
          <motion.div
            key={testimonial?.id}
            variants={itemVariants}
            className="bg-card rounded-2xl p-6 shadow-card hover:shadow-lg transition-all duration-300 border border-border group">

              {/* Header */}
              <div className="flex items-start space-x-4 mb-4">
                <img
                src={testimonial?.avatar}
                alt={testimonial?.avatarAlt}
                className="w-12 h-12 rounded-full object-cover" />

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial?.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial?.role}</p>
                    </div>
                    <div className="flex space-x-1">
                      {renderStars(testimonial?.rating)}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {testimonial?.institution} • {testimonial?.location}
                  </p>
                </div>
              </div>

              {/* Content */}
              <blockquote className="text-muted-foreground leading-relaxed mb-4 italic">
                "{testimonial?.content}"
              </blockquote>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">{testimonial?.metrics?.timeSaved}</div>
                  <div className="text-xs text-muted-foreground">Time Saved</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-emerald-500">{testimonial?.metrics?.accuracy}</div>
                  <div className="text-xs text-muted-foreground">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-xs font-medium text-orange-500">{testimonial?.metrics?.satisfaction}</div>
                  <div className="text-xs text-muted-foreground">Rating</div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center">

          <div className="bg-white rounded-2xl p-8 shadow-card">
            <h3 className="text-xl font-heading font-semibold text-foreground mb-6">
              Trusted by Educational Institutions Worldwide
            </h3>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 items-center">
              <div className="flex flex-col items-center">
                <Icon name="Shield" size={32} className="text-emerald-500 mb-2" />
                <div className="text-sm font-medium text-foreground">FERPA Compliant</div>
                <div className="text-xs text-muted-foreground">Data Protection</div>
              </div>
              
              <div className="flex flex-col items-center">
                <Icon name="Award" size={32} className="text-blue-500 mb-2" />
                <div className="text-sm font-medium text-foreground">ISO 27001</div>
                <div className="text-xs text-muted-foreground">Security Certified</div>
              </div>
              
              <div className="flex flex-col items-center">
                <Icon name="Users" size={32} className="text-purple-500 mb-2" />
                <div className="text-sm font-medium text-foreground">500+ Schools</div>
                <div className="text-xs text-muted-foreground">Active Users</div>
              </div>
              
              <div className="flex flex-col items-center">
                <Icon name="Star" size={32} className="text-yellow-500 mb-2" />
                <div className="text-sm font-medium text-foreground">4.9/5 Rating</div>
                <div className="text-xs text-muted-foreground">Customer Satisfaction</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

};

export default TestimonialsSection;