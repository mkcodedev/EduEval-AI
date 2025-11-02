import React from 'react';
import { motion } from 'framer-motion';
import Icon from 'components/AppIcon';

const MissionVision = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-blue-500/10 rounded-full blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-xl mb-6">
                <Icon name="Target" size={32} className="text-white" />
              </div>
              
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Our Mission
              </h2>
              
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                To responsibly introduce AI-assisted evaluation systems that reduce educator workload, support consistent assessment, and provide faster feedback — without replacing human judgment.
              </p>
              
              <div className="space-y-3">
                {[
                  'Assist teachers with AI, not replace them',
                  'Reduce repetitive marking workload',
                  'Improve consistency and transparency in assessment',
                  'Increase accessibility of digital evaluation tools'
                ].map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Icon name="Check" size={20} className="text-blue-600 mt-1 flex-shrink-0" />
                    <span className="text-slate-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-500/10 rounded-full blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-8 border border-emerald-200">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-xl mb-6">
                <Icon name="Eye" size={32} className="text-white" />
              </div>
              
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Our Vision
              </h2>
              
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                A future where every learner receives timely, fair, and constructive feedback — and educators focus more on teaching than manual grading.
              </p>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 border border-emerald-200">
                  <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                    <Icon name="Users" size={18} className="text-emerald-600" />
                    Beta Phase Goals
                  </h4>
                  <p className="text-sm text-slate-600">
                    Refine AI accuracy with verified pilot institutions in controlled environments
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-4 border border-emerald-200">
                  <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                    <Icon name="Shield" size={18} className="text-emerald-600" />
                    Responsible AI Commitment
                  </h4>
                  <p className="text-sm text-slate-600">
                    Prioritize privacy, compliance, and ethical AI use throughout all operations
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
