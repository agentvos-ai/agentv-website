import { Check } from 'lucide-react';

const Pricing = () => {
  const tiers = [
    {
      name: "Community Edition (OSS)",
      price: "$0",
      description: "Robust evaluation foundation for developers.",
      features: [
        "Core Eval Engine & Hooks",
        "4,600+ Baseline Scenarios",
        "pass@k Multi-attempt Scoring",
        "Local React Native App",
        "Standard JSONL Workflows"
      ],
      cta: "Install via Pip",
      highlight: false
    },
    {
      name: "Enterprise Edition",
      price: "Connect",
      description: "Audit-grade intelligence for the regulated enterprise.",
      features: [
        "Adversarial Fuzzing & Red-Teaming",
        "PII Scanning & Secure Redaction",
        "WORM Audit Logs & Merkle Sync",
        "Ray Distributed Scaling",
        "High-Fidelity Simulation Labs"
      ],
      cta: "Schedule a Demo",
      highlight: true
    }
  ];

  return (
    <section id="editions" className="py-32 relative overflow-hidden bg-bg-darker">
      <div className="container relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="version-badge mb-4">Pricing Model</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6">Scale with <span className="text-gradient">Open Core</span></h2>
          <p className="text-lg text-text-secondary">Start with the open foundation. Scale with enterprise-grade governance and security.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {tiers.map((tier, i) => (
            <div 
              key={i} 
              className={`p-10 rounded-[2.5rem] flex flex-col relative transition-all duration-500 hover:translate-y-[-8px] ${
                tier.highlight 
                  ? 'border-accent-blue/30 bg-accent-blue/[0.03] shadow-[0_0_80px_rgba(56,189,248,0.05)]' 
                  : 'border-white/10 bg-white/[0.02]'
              } border`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-blue text-white text-[10px] uppercase font-bold px-4 py-1.5 rounded-full tracking-widest shadow-lg shadow-accent-blue/20">
                  Production Ready
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2 tracking-tight">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-extrabold tracking-tighter">{tier.price}</span>
                {tier.price.startsWith('$') && <span className="text-text-muted font-medium">/mo</span>}
              </div>
              <p className="text-text-secondary text-sm mb-10 leading-relaxed font-medium">{tier.description}</p>
              
              <div className="flex-1 space-y-5 mb-12">
                {tier.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-4 text-sm font-medium">
                    <Check className={`w-5 h-5 shrink-0 mt-0.5 ${tier.highlight ? 'text-accent-blue' : 'text-accent-green'}`} />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              
              <button className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
                tier.highlight 
                  ? 'bg-accent-blue text-white shadow-xl shadow-accent-blue/20 hover:scale-[1.02]' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/5 blur-[120px] rounded-full pointer-events-none"></div>
    </section>
  );
};

export default Pricing;

