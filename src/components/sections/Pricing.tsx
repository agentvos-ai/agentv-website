import { Check, X } from 'lucide-react';

const Pricing = () => {
  const tiers = [
    {
      name: "Community Edition",
      price: "$0",
      description: "Open Source foundation for developers.",
      features: ["Evaluation Engine", "Hooks & JSON Schemas", "4,600+ Industry Scenarios", "Pass@k Multi-attempt Scoring", "Local React Native App"],
      notIncluded: ["Tool Sandboxing", "Automatic PII Redaction", "High-Fidelity Labs", "RBAC & OIDC SSO"],
      cta: "Install via Pip",
      highlight: false
    },
    {
      name: "Enterprise Edition",
      price: "Custom",
      description: "Audit-grade intelligence for production.",
      features: ["Adversarial Fuzzing", "Tool Sandboxing", "PII Scanning & Redaction", "WORM Audit Logs", "Ray Distributed Execution"],
      notIncluded: [],
      cta: "Talk to an Expert",
      highlight: true
    }
  ];

  return (
    <section id="editions" className="py-24 bg-bg-darker">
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
