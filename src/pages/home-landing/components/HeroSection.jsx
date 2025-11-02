import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-blue-50 pt-20 pb-16 overflow-hidden">
      {/* Background Animation Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-100 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-emerald-100 rounded-full opacity-20 animate-pulse delay-1000"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight">
                Transform Exam Grading with{' '}
                <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                  AI Intelligence
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0"
            >
              Save 80% of grading time with AI-powered PDF evaluation. Automated scoring, intelligent feedback, and seamless human verification for universities and exam‑conducting organizations — including examination boards, government and professional bodies, corporate L&D, training centers, and schools.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button 
                variant="default" 
                size="lg" 
                asChild
                className="group hover:shadow-lg transition-all duration-300"
              >
                <Link to="/authentication-portal">
                  <Icon name="Rocket" size={20} className="mr-2 group-hover:animate-pulse" />
                  Get Started Free
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                asChild
                className="group hover:shadow-md transition-all duration-300"
              >
                <Link to="/contact-support">
                  <Icon name="Calendar" size={20} className="mr-2" />
                  Book a Demo
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 flex items-center justify-center lg:justify-start space-x-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center">
                <Icon name="Check" size={16} className="text-emerald-500 mr-2" />
                No Credit Card Required
              </div>
              <div className="flex items-center">
                <Icon name="Users" size={16} className="text-blue-500 mr-2" />
                Trusted by exam‑conducting institutions
              </div>
            </motion.div>
          </div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="text-xs text-muted-foreground">exam_paper.pdf</div>
                </div>
                
                <div className="space-y-3">
                  <div className="h-2 bg-slate-200 rounded animate-pulse"></div>
                  <div className="h-2 bg-slate-200 rounded w-3/4 animate-pulse delay-100"></div>
                  <div className="h-2 bg-slate-200 rounded w-1/2 animate-pulse delay-200"></div>
                  
                  <div className="bg-emerald-100 border border-emerald-200 rounded-lg p-3 mt-4">
                    <div className="flex items-center text-emerald-700">
                      <Icon name="CheckCircle" size={16} className="mr-2" />
                      <span className="text-sm font-medium">AI Evaluation Complete</span>
                    </div>
                    <div className="text-xs text-emerald-600 mt-1">Score: 85/100 • Processing time: 2.3s</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-blue-500 text-white p-3 rounded-full shadow-lg animate-bounce">
              <Icon name="Brain" size={20} />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-emerald-500 text-white p-3 rounded-full shadow-lg animate-bounce delay-500">
              <Icon name="Zap" size={20} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;