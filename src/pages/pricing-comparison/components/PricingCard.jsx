import React from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';

const PricingCard = ({ plan, isPopular = false, onSelectPlan }) => {
  const { name, price, period, description, features, cta, badge } = plan;

  return (
    <div className={`relative bg-card rounded-lg border-2 p-8 transition-all duration-300 hover:shadow-lg ${
      isPopular 
        ? 'border-primary shadow-md scale-105' 
        : 'border-border hover:border-primary/50'
    }`}>
      {badge && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
            {badge}
          </span>
        </div>
      )}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
          {name}
        </h3>
        <p className="text-muted-foreground mb-4">
          {description}
        </p>
        <div className="mb-6">
          <span className="text-4xl font-bold text-foreground">
            {price}
          </span>
          {period && (
            <span className="text-muted-foreground ml-2">
              {period}
            </span>
          )}
        </div>
      </div>
      <ul className="space-y-4 mb-8">
        {features?.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-0.5">
              <Icon 
                name={feature?.included ? "Check" : "X"} 
                size={16} 
                className={feature?.included ? "text-success" : "text-muted-foreground"}
              />
            </div>
            <span className={`text-sm ${
              feature?.included ? "text-foreground" : "text-muted-foreground"
            }`}>
              {feature?.text}
            </span>
          </li>
        ))}
      </ul>
      <Button
        variant={isPopular ? "default" : "outline"}
        fullWidth
        onClick={() => onSelectPlan(plan)}
        className="mb-4"
      >
        {cta}
      </Button>
      {name === 'Premium' && (
        <p className="text-xs text-muted-foreground text-center">
          30-day money-back guarantee
        </p>
      )}
    </div>
  );
};

export default PricingCard;