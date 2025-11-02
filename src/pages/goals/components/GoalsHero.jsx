import React from 'react';
import { motion } from 'framer-motion';
import Icon from 'components/AppIcon';

const GoalsHero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-600 text-white pt-32 pb-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-300 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
            <Icon name="Target" size={18} />
            <span className="text-sm font-medium">Our Purpose</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
            Transforming Assessment
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-white">
              With Responsible AI
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-blue-100 mb-12 leading-relaxed">
            We aim to make AI-assisted evaluation more accessible, affordable, and efficient for schools, educators, and learners worldwide — while maintaining ethical and compliant use of AI in education.
          </p>
          
          <div className="inline-flex items-center gap-2 px-5 py-3 bg-amber-500/20 border border-amber-400/30 rounded-lg mb-8">
            <Icon name="Info" size={20} className="text-amber-300" />
            <span className="text-sm font-medium text-amber-100">Currently in Beta Phase: Serving selected pilot institutions</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6"
            >
              <div className="text-4xl font-bold mb-2">Pilot</div>
              <div className="text-blue-100 text-sm">Early pilots with initial institutions underway</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6"
            >
              <div className="text-4xl font-bold mb-2">1000s</div>
              <div className="text-blue-100 text-sm">Pages processed during testing phase</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6"
            >
              <div className="text-4xl font-bold mb-2">High</div>
              <div className="text-blue-100 text-sm">Accuracy in benchmark testing vs manual grading</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GoalsHero;
