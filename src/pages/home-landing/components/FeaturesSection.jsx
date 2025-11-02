import React from 'react';
import { motion } from 'framer-motion';
import Icon from 'components/AppIcon';

const FeaturesSection = () => {
  const features = [
    {
      id: 1,
      icon: "Clock",
      title: "Save 80% Grading Time",
      description: "Automated AI evaluation processes exam papers in seconds, freeing teachers to focus on student development and personalized feedback.",
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      id: 2,
      icon: "Target",
      title: "99.5% Accuracy Rate",
      description: "Advanced AI algorithms ensure consistent and precise evaluation with intelligent pattern recognition and contextual understanding.",
      color: "text-emerald-500",
      bgColor: "bg-emerald-50"
    },
    {
      id: 3,
      icon: "FileText",
      title: "Smart PDF Processing",
      description: "Upload multiple exam papers simultaneously with OCR text extraction and automated answer detection across various formats.",
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      id: 4,
      icon: "Users",
      title: "Teacher Verification",
      description: "Seamless workflow for teachers to review, approve, and add personalized comments to AI-generated evaluations.",
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      id: 5,
      icon: "BarChart3",
      title: "Detailed Analytics",
      description: "Comprehensive performance insights with error pattern analysis, student progress tracking, and institutional reporting.",
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      id: 6,
      icon: "Shield",
      title: "Secure & Compliant",
      description: "FERPA-compliant data handling with enterprise-grade security, encrypted storage, and role-based access controls.",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50"
    }
  ];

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

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Why Institutions Choose EduEval AI
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Transform your examination process with cutting-edge AI designed for universities and exam‑conducting organizations.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features?.map((feature) => (
            <motion.div
              key={feature?.id}
              variants={itemVariants}
              className="group bg-card rounded-xl p-6 shadow-card hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/20"
            >
              <div className={`w-12 h-12 ${feature?.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={feature?.icon} size={24} className={feature?.color} />
              </div>
              
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {feature?.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature?.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Institutions Using AI</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-500 mb-2">2M+</div>
              <div className="text-sm text-muted-foreground">Papers Evaluated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-500 mb-2">80%</div>
              <div className="text-sm text-muted-foreground">Time Saved</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-2">99.5%</div>
              <div className="text-sm text-muted-foreground">Accuracy Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;