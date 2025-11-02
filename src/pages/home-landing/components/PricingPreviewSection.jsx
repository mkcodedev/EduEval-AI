import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';

const PricingPreviewSection = () => {
  const plans = [
    {
      id: 1,
      name: "Freemium",
      price: "Free",
      period: "forever",
  description: "Perfect for small institutions and individual evaluators to get started with AI evaluation.",
      features: [
        "Up to 50 evaluations/month",
        "Basic AI evaluation",
        "PDF upload & processing",
        "Teacher verification",
        "Email support",
        "Basic analytics"
      ],
      limitations: [
        "Limited to 2 teachers",
        "No batch processing",
        "Standard support only"
      ],
      cta: "Start Free",
      popular: false,
      color: "border-border"
    },
    {
      id: 2,
      name: "Premium",
      price: "$49",
      period: "per month",
  description: "Comprehensive solution for universities and exam‑conducting organizations with advanced features.",
      features: [
        "Unlimited evaluations",
        "Advanced AI with GPT-4",
        "Batch processing",
        "Custom marking schemes",
        "Advanced analytics & reports",
        "API access",
        "Priority support",
        "Multi-language support",
        "White-label options",
        "Data export & backup"
      ],
      limitations: [],
      cta: "Start Premium Trial",
      popular: true,
      color: "border-primary"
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
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Choose the plan that fits your institution's needs. Start free and upgrade as you grow.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {plans?.map((plan) => (
            <motion.div
              key={plan?.id}
              variants={itemVariants}
              className={`relative bg-card rounded-2xl p-8 shadow-card hover:shadow-lg transition-all duration-300 border-2 ${plan?.color} ${
                plan?.popular ? 'transform scale-105' : ''
              }`}
            >
              {plan?.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                  {plan?.name}
                </h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl font-bold text-primary">{plan?.price}</span>
                  {plan?.price !== "Free" && (
                    <span className="text-muted-foreground ml-2">/{plan?.period}</span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm">
                  {plan?.description}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <h4 className="font-semibold text-foreground mb-3 flex items-center">
                    <Icon name="Check" size={16} className="text-emerald-500 mr-2" />
                    What's Included
                  </h4>
                  <ul className="space-y-2">
                    {plan?.features?.map((feature, index) => (
                      <li key={index} className="flex items-start text-sm text-muted-foreground">
                        <Icon name="Check" size={14} className="text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {plan?.limitations?.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-3 flex items-center">
                      <Icon name="X" size={16} className="text-red-500 mr-2" />
                      Limitations
                    </h4>
                    <ul className="space-y-2">
                      {plan?.limitations?.map((limitation, index) => (
                        <li key={index} className="flex items-start text-sm text-muted-foreground">
                          <Icon name="X" size={14} className="text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                          {limitation}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Button
                variant={plan?.popular ? "default" : "outline"}
                size="lg"
                fullWidth
                asChild
                className="group"
              >
                <Link to="/authentication-portal">
                  <Icon name="ArrowRight" size={16} className="mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                  {plan?.cta}
                </Link>
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <div className="bg-muted rounded-xl p-6">
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Icon name="Shield" size={16} className="text-emerald-500 mr-2" />
                FERPA Compliant
              </div>
              <div className="flex items-center">
                <Icon name="CreditCard" size={16} className="text-blue-500 mr-2" />
                No Setup Fees
              </div>
              <div className="flex items-center">
                <Icon name="RefreshCw" size={16} className="text-purple-500 mr-2" />
                Cancel Anytime
              </div>
              <div className="flex items-center">
                <Icon name="Headphones" size={16} className="text-orange-500 mr-2" />
                24/7 Support
              </div>
            </div>
          </div>
          
          <div className="mt-6">
            <Link 
              to="/pricing-comparison" 
              className="text-primary hover:text-primary/80 font-medium transition-colors duration-300 flex items-center justify-center"
            >
              View Detailed Pricing Comparison
              <Icon name="ArrowRight" size={16} className="ml-2" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingPreviewSection;