import { ArrowRight, Search, Zap, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Simulate",
      description: "Mutator Engine injects industrial edge-cases, schema drift, and reasoning-traps to stress-test agent reliability."
    },
    {
      icon: Zap,
      title: "Judge",
      description: "Luna-Judge scores trajectories using the NIST AI-100-1 Weighted Severity Model (WSM) for industrial parity."
    },
    {
      icon: CheckCircle,
      title: "Attest",
      description: "Generate cryptographically signed, WORM-compliant Verification Certificates (VC v3.0.0) for regulatory audit."
    }
  ];

  return (
    <section id="architecture" className="bg-bg-darker relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[800px] bg-accent-neon/5 blur-[160px] rounded-full pointer-events-none"></div>

      <div className="section-container container relative z-10">
        <div className="text-center mb-24">
          <div className="version-badge mb-8">Industrial Lifecycle</div>
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter premium-gradient-text uppercase italic">The Standard <span className="text-accent-neon">Workflow</span></h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            AgentV OS makes evaluation reproducible, transparent, and provably reliable.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-16 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[4.5rem] left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-bg-card rounded-[2rem] flex items-center justify-center mb-10 border border-white/10 shadow-2xl transition-all duration-500 group-hover:border-accent-neon group-hover:scale-110 relative">
                <step.icon className="w-10 h-10 text-accent-neon group-hover:drop-shadow-[0_0_10px_rgba(93,255,168,0.5)] transition-all" />
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent-blue rounded-full flex items-center justify-center text-[10px] font-black border-4 border-bg-darker shadow-xl">
                  {i + 1}
                </div>
              </div>
              <h3 className="text-2xl font-black mb-4 tracking-tight">{step.title}</h3>
              <p className="text-text-secondary text-base leading-relaxed mb-8 max-w-xs">
                {step.description}
              </p>
              {i < steps.length - 1 && (
                <div className="md:hidden w-px h-16 bg-gradient-to-b from-white/10 to-transparent my-4"></div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <button className="flex items-center gap-2 text-accent-neon font-bold hover:gap-3 transition-all">
            Explore the Framework <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
