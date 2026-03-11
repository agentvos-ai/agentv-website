import React from 'react';
import { Check, X } from 'lucide-react';

const Pricing = () => {
  const tiers = [
    {
      name: "Community",
      price: "$0",
      description: "For individual developers & researchers.",
      features: ["Open Source Core", "AES Specification 2.0", "Basic Metrics", "CLI Tools", "Community Support"],
      notIncluded: ["Enterprise Triage", "Production Drift Tracking", "RBAC & SSO", "Hardened Sandbox"],
      cta: "Install via NPM",
      highlight: false
    },
    {
      name: "Pro",
      price: "$499",
      description: "For scaling agentic products.",
      features: ["Everything in Community", "Unlimited Scenarios", "Advanced Triage Service", "Visual Trace Debugger", "Priority Support"],
      notIncluded: ["SLA Guarantees", "Custom Simulators", "Isolated Compute"],
      cta: "Start Free Trial",
      highlight: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For high-stakes infrastructure.",
      features: ["Full Governance Suite", "Hardened Docker Sandbox", "Cloud & On-Prem Drift Tracking", "RBAC / SSO / Audit Logs", "Dedicated Solution Arch"],
      notIncluded: [],
      cta: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <section className="py-24 bg-bg-darker">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Pricing</h2>
          <p className="text-text-secondary">AgentEval is Open Core. Start free, scale as you grow.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <div 
              key={i} 
              className={`glass-card p-8 flex flex-col relative ${tier.highlight ? 'border-accent-blue/50 bg-accent-blue/5 scale-105 z-10' : ''}`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-blue text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-extrabold">{tier.price}</span>
                {tier.price !== "Custom" && <span className="text-text-muted text-sm">/mo</span>}
              </div>
              <p className="text-text-muted text-sm mb-8">{tier.description}</p>
              
              <div className="flex-1 space-y-4 mb-8">
                {tier.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 text-accent-green mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
                {tier.notIncluded.map((f, j) => (
                  <div key={j} className="flex items-start gap-3 text-sm text-text-muted">
                    <X className="w-4 h-4 text-red-500/50 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              
              <button className={`btn w-full py-3 ${tier.highlight ? 'btn-primary bg-accent-blue' : 'btn-secondary'}`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
