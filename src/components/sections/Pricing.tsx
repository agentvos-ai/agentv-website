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
        "4,600+ Baseline Scenarios",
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
      name: "SaaS Growth",
      price: "Connect",
      description: "Verification-as-a-Service for scaling teams.",
      features: [
        "Public Category Leaderboards",
        "Proof of Performance Badges",
        "Native Adapters (OpenAI, Gemini, Anthropic, Ollama, Grok)",
        "Token-optimized VaaS Run",
        "Priority Support Early Access"
      ],
      cta: "Schedule a Demo",
      path: "/book-demo",
      isExternal: false,
      highlight: true,
      badge: "Recommended for Vendors and Power Users",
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
    <section id="editions" className="py-32 relative overflow-hidden bg-bg-darker">
      <div className="container relative z-10">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-indigo opacity-80 mb-4 block">Offering Flavors</span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-8 premium-gradient-text">
            Scale with AgentEval OS
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed">
            Start with the open foundation. Scale with high-assurance <br className="hidden md:block" /> governance and managed infrastructure.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier, i) => (
            <div 
              key={i} 
              className={`p-10 rounded-[2.5rem] flex flex-col relative transition-all duration-500 hover:translate-y-[-8px] border ${
                tier.badge 
                  ? `${tier.borderClass} ${tier.bgClass} shadow-[0_0_80px_rgba(56,189,248,0.05)]` 
                  : 'border-white/10 bg-white/[0.02]'
              } group`}
            >
              {tier.badge && (
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 ${tier.badgeBg} text-white text-[10px] uppercase font-bold px-4 py-1.5 rounded-full tracking-widest shadow-lg z-20 whitespace-nowrap`}>
                  {tier.badge}
                </div>
              )}
              <div className={`absolute -inset-px rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity blur-md`}></div>
              <div className="relative h-full flex flex-col">
              <h3 className={`text-2xl font-bold mb-2 tracking-tight ${tier.badge ? `group-hover:text-white` : `group-hover:text-accent-green`} transition-colors`}>{tier.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-extrabold tracking-tighter">{tier.price}</span>
                {tier.price.startsWith('$') && <span className="text-text-muted font-medium">/mo</span>}
              </div>
              <p className="text-text-secondary text-sm mb-10 leading-relaxed font-medium min-h-[40px]">{tier.description}</p>
              
              <div className="flex-1 space-y-5 mb-12 pt-8 border-t border-white/5">
                {tier.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-4 text-[11px] font-bold uppercase tracking-wider text-text-muted group-hover:text-white transition-colors">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${tier.badge ? `text-white` : `text-accent-green`}`} />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              
              {tier.isExternal ? (
                <a 
                  href={tier.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 rounded-2xl font-bold text-base text-center transition-all ${
                    tier.badge 
                      ? `${tier.badgeBg} text-white shadow-xl hover:scale-[1.02]` 
                      : 'bg-white/5 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {tier.cta}
                </a>
              ) : (
                <Link 
                  to={tier.path}
                  className={`w-full py-4 rounded-2xl font-bold text-base text-center transition-all ${
                    tier.badge 
                      ? `${tier.badgeBg} text-white shadow-xl hover:scale-[1.02]` 
                      : 'bg-white/5 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {tier.cta}
                </Link>
              )}
              </div>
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

