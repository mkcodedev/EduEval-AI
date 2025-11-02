import React from 'react';
import Icon from 'components/AppIcon';

const FeatureComparisonTable = () => {
  const comparisonData = [
    {
      category: "Evaluation Features",
      features: [
        { name: "Monthly PDF Evaluations", freemium: "10", premium: "Unlimited" },
        { name: "AI-Powered Grading", freemium: true, premium: true },
        { name: "Batch Processing", freemium: false, premium: true },
        { name: "Custom Marking Schemes", freemium: false, premium: true },
        { name: "Advanced OCR", freemium: false, premium: true, info: 'OCR for scanned and handwritten scripts' }
      ]
    },
    {
      category: "User Management",
      features: [
        { name: "Teachers per Organization", freemium: "3", premium: "Unlimited" },
        { name: "Students per Organization", freemium: "50", premium: "Unlimited" },
        { name: "Role-based Access", freemium: true, premium: true },
        { name: "Multi-organization Support", freemium: false, premium: true }
      ]
    },
    {
      category: "Analytics & Reports",
      features: [
        { name: "Basic Performance Reports", freemium: true, premium: true },
        { name: "Advanced Analytics Dashboard", freemium: false, premium: true },
        { name: "Custom Report Builder", freemium: false, premium: true },
        { name: "Data Export (CSV/PDF)", freemium: false, premium: true },
        { name: "Historical Data (Months)", freemium: "3", premium: "Unlimited" }
      ]
    },
    {
      category: "Integration & API",
      features: [
        { name: "API Access", freemium: false, premium: true },
        { name: "Webhook Support", freemium: false, premium: true },
        { name: "Third-party Integrations", freemium: false, premium: true },
        { name: "Single Sign-On (SSO)", freemium: false, premium: true, info: 'SAML 2.0 / OAuth 2.0' }
      ]
    },
    {
      category: "Support & Training",
      features: [
        { name: "Email Support", freemium: true, premium: true },
        { name: "Priority Support", freemium: false, premium: true },
        { name: "Phone Support", freemium: false, premium: true },
        { name: "Training Sessions", freemium: false, premium: true },
        { name: "Dedicated Account Manager", freemium: false, premium: "Enterprise" }
      ]
    }
  ];

  const Legend = () => (
    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1"><Icon name="Check" size={14} className="text-emerald-500" /> Included</span>
      <span className="inline-flex items-center gap-1"><span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">Limited</span></span>
      <span className="inline-flex items-center gap-1"><span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">Unlimited</span></span>
      <span className="inline-flex items-center gap-1"><span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">Enterprise</span></span>
      <span className="inline-flex items-center gap-1"><Icon name="X" size={14} className="text-slate-400" /> Not available</span>
    </div>
  );

  const renderBadge = (label, variant = 'default') => {
    const styles = {
      default: 'bg-muted text-foreground/80',
      unlimited: 'bg-blue-100 text-blue-700',
      limited: 'bg-amber-100 text-amber-700',
      enterprise: 'bg-purple-100 text-purple-700',
    };
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${styles[variant] || styles.default}`}>
        {label}
      </span>
    );
  };

  const renderFeatureValue = (value) => {
    if (typeof value === 'boolean') {
      return (
        <Icon
          name={value ? 'Check' : 'X'}
          size={16}
          className={value ? 'text-emerald-500' : 'text-slate-400'}
          aria-label={value ? 'Included' : 'Not available'}
        />
      );
    }
    if (typeof value === 'string') {
      const lower = value.toLowerCase();
      if (lower.includes('unlimited')) return renderBadge(value, 'unlimited');
      if (lower.includes('enterprise')) return renderBadge(value, 'enterprise');
      if (/(^\d+$)|students|teachers|months/i.test(value)) return <span className="text-sm font-medium">{value}</span>;
      return renderBadge(value, 'limited');
    }
    return <span className="text-sm text-muted-foreground">-</span>;
  };

  const MobileCards = () => (
    <div className="md:hidden space-y-6">
      {comparisonData.map((category, cIdx) => (
        <div key={cIdx} className="bg-card rounded-lg border border-border overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-amber-50">
            <div className="text-sm font-medium text-amber-800">
              {category.category}
            </div>
          </div>
          <div className="divide-y divide-border">
            {category.features.map((feature, fIdx) => (
              <div key={fIdx} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-foreground" title={feature.info || ''}>{feature.name}</div>
                    {feature.info && (
                      <div className="text-xs text-muted-foreground mt-1">{feature.info}</div>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <div className="rounded-md border border-border p-2">
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1">Freemium</div>
                    <div className="flex items-center gap-2">{renderFeatureValue(feature.freemium)}</div>
                  </div>
                  <div className="rounded-md border border-border p-2">
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1">Premium</div>
                    <div className="flex items-center gap-2">{renderFeatureValue(feature.premium)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="px-6 py-4 bg-muted border-b border-border flex items-center justify-between">
        <h3 className="text-lg font-heading font-semibold text-foreground">Detailed Feature Comparison</h3>
        <div className="hidden md:block"><Legend /></div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full table-fixed">
          <colgroup>
            <col className="w-1/2" />
            <col className="w-1/4" />
            <col className="w-1/4" />
          </colgroup>
          <thead className="sticky top-0 bg-card/95 backdrop-blur border-b border-border z-10">
            <tr>
              <th className="text-left py-4 px-6 font-medium text-foreground">Features</th>
              <th className="text-center py-4 px-6 font-medium text-foreground">Freemium</th>
              <th className="text-center py-4 px-6 font-medium text-foreground border-l border-border">Premium</th>
            </tr>
          </thead>
          <tbody>
            {comparisonData.map((category, categoryIndex) => (
              <React.Fragment key={categoryIndex}>
                <tr className="bg-amber-50">
                  <td colSpan={3} className="py-3 px-6 font-medium border-b border-border text-amber-800 border-l-4 border-amber-300">
                    {category.category}
                  </td>
                </tr>
                {category.features.map((feature, featureIndex) => (
                  <tr key={featureIndex} className="border-b border-border hover:bg-muted/30 transition-colors align-middle">
                    <td className="py-3 px-6 text-sm text-foreground" title={feature.info || ''}>
                      <div className="flex items-center gap-2">
                        {feature.info && <Icon name="Info" size={14} className="text-muted-foreground" />}
                        <span>{feature.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-6 text-center">
                      <div className="flex justify-center items-center min-h-[20px]">
                        {renderFeatureValue(feature.freemium)}
                      </div>
                    </td>
                    <td className="py-3 px-6 text-center border-l border-border">
                      <div className="flex justify-center items-center min-h-[20px]">
                        {renderFeatureValue(feature.premium)}
                      </div>
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
        <div className="px-6 py-3 border-t border-border md:hidden">
          <Legend />
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="p-4 md:hidden">
        <MobileCards />
        <div className="mt-4"><Legend /></div>
      </div>
    </div>
  );
};

export default FeatureComparisonTable;