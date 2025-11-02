import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';

const CTASection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-r from-primary to-emerald-500 rounded-3xl p-8 lg:p-12 overflow-hidden"
        >
          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/5 rounded-full animate-pulse delay-1000"></div>
          </div>

          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div className="text-center lg:text-left text-white">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl sm:text-4xl font-heading font-bold mb-4"
              >
                Ready to Transform Your Institution's Evaluation Process?
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg opacity-90 mb-6 max-w-lg mx-auto lg:mx-0"
              >
                Join hundreds of educational institutions already saving time and improving accuracy with AI-powered exam evaluation.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
              >
                <Button 
                  variant="secondary" 
                  size="lg" 
                  asChild
                  className="bg-white text-primary hover:bg-slate-50 group"
                >
                  <Link to="/authentication-portal">
                    <Icon name="Rocket" size={20} className="mr-2 group-hover:animate-pulse" />
                    Start Free Trial
                  </Link>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  asChild
                  className="border-white text-white hover:bg-white hover:text-primary group"
                >
                  <Link to="/contact-support">
                    <Icon name="Calendar" size={20} className="mr-2" />
                    Schedule Demo
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-2 sm:space-y-0 sm:space-x-6 text-sm opacity-90"
              >
                <div className="flex items-center">
                  <Icon name="Check" size={16} className="mr-2" />
                  No Credit Card Required
                </div>
                <div className="flex items-center">
                  <Icon name="Clock" size={16} className="mr-2" />
                  Setup in 5 Minutes
                </div>
                <div className="flex items-center">
                  <Icon name="Shield" size={16} className="mr-2" />
                  FERPA Compliant
                </div>
              </motion.div>
            </div>

            {/* Visual Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">80%</div>
                    <div className="text-xs text-white/80">Time Saved</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">99.5%</div>
                    <div className="text-xs text-white/80">Accuracy</div>
                  </div>
                </div>
                
                <div className="bg-white/20 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white text-sm">AI Evaluation Progress</span>
                    <span className="text-white text-xs">2.3s</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-white h-2 rounded-full w-full animate-pulse"></div>
                  </div>
                </div>
              </div>

              {/* Floating Icons */}
              <div className="absolute -top-4 -right-4 bg-white/20 backdrop-blur-sm rounded-full p-3 animate-bounce">
                <Icon name="Brain" size={20} className="text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white/20 backdrop-blur-sm rounded-full p-3 animate-bounce delay-500">
                <Icon name="Zap" size={20} className="text-white" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Additional Trust Signals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground mb-6">
            Trusted by exam‑conducting institutions worldwide
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center space-x-2">
              <Icon name="GraduationCap" size={24} className="text-primary" />
              <span className="font-medium text-foreground">Harvard Extension</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="BookOpen" size={24} className="text-emerald-500" />
              <span className="font-medium text-foreground">MIT OpenCourseWare</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={24} className="text-blue-500" />
              <span className="font-medium text-foreground">Stanford Online</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={24} className="text-purple-500" />
              <span className="font-medium text-foreground">Oxford Digital</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;