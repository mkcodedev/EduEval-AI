import React from 'react';
import { motion } from 'framer-motion';
import Icon from 'components/AppIcon';

const HowItWorksSection = () => {
  const steps = [
  {
    id: 1,
    icon: "Upload",
    title: "Upload Exam Papers",
    description: "Simply drag and drop PDF exam papers or upload multiple files at once. Our system supports various formats and handwriting styles.",
    image: "https://images.unsplash.com/photo-1678458536606-f502cab098b1",
    imageAlt: "Teacher uploading exam papers to computer with multiple PDF documents on screen"
  },
  {
    id: 2,
    icon: "Brain",
    title: "AI Evaluation Process",
    description: "Advanced AI algorithms analyze answers, compare with marking schemes, and generate detailed feedback with accuracy scores in real-time.",
    image: "https://images.unsplash.com/photo-1674027215032-f0c4292318ee",
    imageAlt: "Artificial intelligence processing exam papers with digital brain visualization and data analysis"
  },
  {
    id: 3,
    icon: "UserCheck",
    title: "Teacher Verification",
    description: "Teachers review AI evaluations, add personalized comments, and approve final grades through an intuitive verification interface.",
    image: "https://images.unsplash.com/photo-1695374688412-4d6ff0bf6c6c",
    imageAlt: "Female teacher reviewing student exam results on tablet with verification interface and grade approval system"
  }];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12">

          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            How EduEval AI Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience the future of exam evaluation with our simple three-step process that transforms traditional grading.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12">

          {steps?.map((step, index) =>
          <motion.div
            key={step?.id}
            variants={itemVariants}
            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-12`}>

              {/* Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mr-4 font-bold text-lg">
                    {step?.id}
                  </div>
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Icon name={step?.icon} size={24} className="text-primary" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
                  {step?.title}
                </h3>
                
                <p className="text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
                  {step?.description}
                </p>

                {/* Process Indicator */}
                {index < steps?.length - 1 &&
              <div className="hidden lg:flex items-center mt-8">
                    <div className="flex-1 h-0.5 bg-gradient-to-r from-primary to-emerald-500"></div>
                    <Icon name="ArrowRight" size={20} className="text-primary mx-2" />
                  </div>
              }
              </div>

              {/* Visual */}
              <div className="flex-1 max-w-md">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
                  <div className="relative bg-white rounded-2xl p-2 shadow-lg">
                    <img
                    src={step?.image}
                    alt={step?.imageAlt}
                    className="w-full h-64 object-cover rounded-xl" />

                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md">
                      <Icon name={step?.icon} size={20} className="text-primary" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16">

          <div className="bg-gradient-to-r from-primary to-emerald-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-heading font-bold mb-4">
              Ready to Transform Your Grading Process?
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Join hundreds of schools already saving time and improving accuracy with AI-powered evaluation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-300 flex items-center justify-center">
                <Icon name="Play" size={20} className="mr-2" />
                Watch Demo
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors duration-300 flex items-center justify-center">
                <Icon name="Calendar" size={20} className="mr-2" />
                Schedule Call
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

};

export default HowItWorksSection;