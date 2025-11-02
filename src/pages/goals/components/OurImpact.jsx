import React from 'react';
import { motion } from 'framer-motion';
import Icon from 'components/AppIcon';

const OurImpact = () => {
  const stats = [
    {
      icon: 'FileCheck',
      value: 'Pilot',
      label: 'Testing Phase',
      description: 'Early pilots with initial institutions underway'
    },
    {
      icon: 'Clock',
      value: '1000s',
      label: 'Pages Processed',
      description: 'During controlled testing phase'
    },
    {
      icon: 'Users',
      value: 'Hours',
      label: 'Time Saved',
      description: 'Reported by educators in pilot tests'
    },
    {
      icon: 'Award',
      value: 'High',
      label: 'Accuracy Rate',
      description: 'In benchmark testing vs manual grading'
    },
    {
      icon: 'Globe',
      value: 'Beta',
      label: 'Access Stage',
      description: 'Selected verified institutions only'
    },
    {
      icon: 'Shield',
      value: '100%',
      label: 'Compliance Focus',
      description: 'Privacy-first approach in all operations'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Impact So Far
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Early pilot numbers from controlled testing environments
          </p>
          <p className="text-sm text-slate-500 mt-2">
            All numbers are from pilot testing and may evolve as we scale
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl border border-slate-200"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                <Icon name={stat.icon} size={28} className="text-white" />
              </div>
              
              <div className="text-4xl sm:text-5xl font-bold text-blue-600 mb-2">
                {stat.value}
              </div>
              
              <div className="text-lg font-semibold text-slate-900 mb-2">
                {stat.label}
              </div>
              
              <p className="text-sm text-slate-600">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <Icon name="Quote" size={48} className="mx-auto mb-6 opacity-50" />
          <blockquote className="text-2xl sm:text-3xl font-medium mb-6 italic">
            "AI-assisted evaluation helped our teachers reduce workload during the pilot. The final decision is still with teachers, but AI speeds the process."
          </blockquote>
          <div className="text-lg">
            <div className="font-semibold">Pilot School Administrator</div>
            <div className="text-blue-200">Early Access Participant</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurImpact;
