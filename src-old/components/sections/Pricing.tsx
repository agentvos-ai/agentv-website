import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const tiers = [
    {
      name: "FOSS Foundation",
      price: "$0",
      description: "Our gift to the community. A high-fidelity evaluation OS.",
      features: [
        "Core Eval Engine & Hooks",
        "5,000+ Baseline Scenarios",
        "pass@k Multi-attempt Scoring",
        "Standard JSONL Workflows",
        "Community Support"
      ],
      cta: "Install via Pip",
      path: "https://github.com/najeed/ai-agent-eval-harness",
      isExternal: true,
      highlight: false,
      color: 'accent-green',
      badgeBg: 'bg-accent-green',
      borderClass: 'border-accent-green/30',
      bgClass: 'bg-accent-green/[0.02]'
    },
    {
      name: "SaaS Scaler",
      price: "Connect",
      description: "Verification-as-a-Service for scaling teams.",
      features: [
        "Public Category Leaderboards",
        "Proof of Performance Badges",
        "Native Adapters (OpenAI, Gemini, Anthropic, Ollama, Grok)",
        "Token-optimized VaaS Run",
        "Priority Support Early Access"
      ],
      cta: "Book a Demo",
      path: "/book-demo",
      isExternal: false,
      highlight: true,
      badge: "Recommended for Power Users & Vendors",
      color: 'accent-blue',
      badgeBg: 'bg-accent-blue',
      borderClass: 'border-accent-blue/30',
      bgClass: 'bg-accent-blue/[0.03]'
    },
    {
      name: "Enterprise Edition",
      price: "Connect",
      description: "Audit-grade intelligence for high-stakes environments.",
      features: [
        "PII Redaction Pods",
        "WORM Audit Logs",
        "Air-gapped Deployment",
        "Regulatory Audit Packs",
        "Adaptive Sandbox Controls"
      ],
      cta: "Contact Sales",
      path: "/contact",
      isExternal: false,
      highlight: false,
      badge: "Recommended for Mission Critical Ops",
      color: 'accent-purple',
      badgeBg: 'bg-accent-purple',
      borderClass: 'border-accent-purple/30',
      bgClass: 'bg-accent-purple/[0.03]'
    }
  ];

  return (
    <section id="pricing" className="py-32 relative overflow-hidden bg-bg-darker">
      <div className="container relative z-10">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-indigo opacity-80 mb-4 block">Offering Flavors</span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-8 premium-gradient-text">
            Scale with AgentV OS
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed">
            Start with the open foundation. Scale with high-assurance <br className="hidden md:block" /> governance and managed infrastructure.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className="glass-card flex flex-col group !pt-16 relative"
            >
              {tier.badge && (
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest whitespace-nowrap shadow-2xl z-30 text-white ${tier.name === 'SaaS Scaler' ? 'bg-blue-600' : 'bg-purple-600'}`}>
                  {tier.badge}
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2 tracking-tight text-white group-hover:text-accent-neon transition-colors">{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-extrabold tracking-tighter text-white">{tier.price}</span>
                {tier.price.startsWith('$') && <span className="text-text-muted font-medium">/mo</span>}
              </div>
              <p className="text-text-secondary text-sm mb-10 leading-relaxed font-medium min-h-[40px]">{tier.description}</p>

              <div className="flex-1 space-y-5 mb-12 pt-8 border-t border-white/5">
                {tier.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-4 text-[10px] font-bold uppercase tracking-wider text-text-muted group-hover:text-white transition-colors">
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-accent-neon" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              {tier.isExternal ? (
                <a
                  href={tier.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full"
                >
                  {tier.cta}
                </a>
              ) : (
                <Link
                  to={tier.path}
                  className="btn btn-primary w-full"
                >
                  {tier.cta}
                </Link>
              )}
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

