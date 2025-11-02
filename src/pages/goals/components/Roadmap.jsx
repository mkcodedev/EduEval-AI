import React from 'react';
import { motion } from 'framer-motion';
import Icon from 'components/AppIcon';

const Roadmap = () => {
  const milestones = [
    {
      year: '2024',
      quarter: 'Q4',
      title: 'Beta Program Launch',
      status: 'completed',
      achievements: [
        'Initial pilot testing with selected institutions',
        'Core AI evaluation engine development',
        'Privacy and compliance framework established'
      ]
    },
    {
      year: '2025',
      quarter: 'Q1-Q2',
      title: 'Beta Expansion',
      status: 'in-progress',
      achievements: [
        'Expand pilot program to verified educators',
        'Refine AI accuracy based on feedback',
        'Multi-language support development',
        'Advanced analytics dashboard'
      ]
    },
    {
      year: '2025',
      quarter: 'Q3-Q4',
      title: 'Global Rollout (Planned)',
      status: 'planned',
      achievements: [
        'Wider availability post-pilot improvements',
        'Enterprise features for institutions',
        'LMS/ERP integration capabilities',
        'Enhanced security certifications'
      ]
    },
    {
      year: '2026',
      quarter: 'Planned',
      title: 'Advanced Features (R&D)',
      status: 'planned',
      achievements: [
        'Handwriting recognition research phase',
        'Voice-based evaluation testing',
        'Predictive analytics exploration',
        'AI model customization for institutions'
      ]
    },
    {
      year: '2027+',
      quarter: 'Vision',
      title: 'Long-term Goals',
      status: 'vision',
      achievements: [
        'Expanded global accessibility',
        'Continued AI improvements',
        'Additional compliance certifications',
        'Enhanced educator support tools'
      ]
    }
  ];

  const statusColors = {
    completed: 'bg-emerald-500',
    'in-progress': 'bg-blue-500',
    planned: 'bg-amber-500',
    vision: 'bg-purple-500'
  };

  const statusIcons = {
    completed: 'CheckCircle',
    'in-progress': 'Loader',
    planned: 'Calendar',
    vision: 'Sparkles'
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
            Our Roadmap
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-2">
            Planned development stages — intentions, not guaranteed timelines
          </p>
          <p className="text-sm text-slate-500">
            Roadmap reflects current plans and may be adjusted based on pilot feedback and market conditions
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-blue-500 to-purple-500"></div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:gap-8`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -ml-2 rounded-full bg-white border-4 border-current z-10"
                  style={{ color: statusColors[milestone.status].replace('bg-', '#') }}
                ></div>

                {/* Content */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'} pl-20 md:pl-0`}>
                  <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 ${statusColors[milestone.status]} text-white rounded-full text-sm font-medium mb-3`}>
                      <Icon name={statusIcons[milestone.status]} size={14} />
                      <span className="capitalize">{milestone.status.replace('-', ' ')}</span>
                    </div>
                    
                    <div className="flex items-baseline gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-slate-900">
                        {milestone.title}
                      </h3>
                      <span className="text-sm text-slate-500 font-medium">
                        {milestone.year} {milestone.quarter}
                      </span>
                    </div>
                    
                    <ul className="space-y-2 mt-4">
                      {milestone.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-600">
                          <Icon name="Check" size={16} className="text-emerald-600 mt-1 flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="hidden md:block w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
