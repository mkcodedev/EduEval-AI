import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from 'components/ui/Button';

const TeamSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            Join Us on This Journey
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            We're building the future of education assessment, and we'd love to have you with us—whether as a user, partner, or team member.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              size="lg"
              asChild
              iconName="Rocket"
            >
              <Link to="/authentication-portal">
                Get Started Free
              </Link>
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              asChild
              iconName="Mail"
            >
              <Link to="/contact-support">
                Get in Touch
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
