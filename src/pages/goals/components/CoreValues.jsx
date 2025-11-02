import React from 'react';
import { motion } from 'framer-motion';
import Icon from 'components/AppIcon';

const CoreValues = () => {
  const values = [
    {
      icon: 'Heart',
      title: 'Student-First',
      description: 'AI assists evaluation, but final authority and judgment always remain with educators.',
      color: 'red'
    },
    {
      icon: 'Shield',
      title: 'Integrity',
      description: 'No misuse of student data or results. Privacy and security are non-negotiable.',
      color: 'blue'
    },
    {
      icon: 'Lightbulb',
      title: 'Innovation',
      description: 'Continuous improvement with responsible AI development and testing practices.',
      color: 'yellow'
    },
    {
      icon: 'Users',
      title: 'Inclusivity',
      description: 'Designed for diverse institutions, languages, and learning contexts worldwide.',
      color: 'purple'
    },
    {
      icon: 'CheckSquare',
      title: 'Compliance-First',
      description: 'Built with privacy, security, and policy awareness from the ground up.',
      color: 'emerald'
    },
    {
      icon: 'Scale',
      title: 'Transparency',
      description: 'Clear communication about AI capabilities, limitations, and decision-making processes.',
      color: 'orange'
    }
  ];

  const iconColors = {
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    emerald: 'bg-emerald-500',
    orange: 'bg-orange-500'
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Core Values
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Legally neutral principles guiding responsible AI use in education
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 ${iconColors[value.color]} rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                <Icon name={value.icon} size={28} className="text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {value.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
