import { ArrowRight, Search, Zap, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Standardized Scenarios",
      description: "Test agents on structured, repeatable tasks designed to surface edge cases and logic failures."
    },
    {
      icon: Zap,
      title: "Flight Recorder & Replay",
      description: "Inspect every step of an agent's reasoning process with deep-trace visual debugging and replay."
    },
    {
      icon: CheckCircle,
      title: "Public Benchmarks",
      description: "Compare your agent against the first open, transparent leaderboard for agentic systems."
    }
  ];

  return (
    <section id="architecture" className="bg-bg-dark border-t border-glass-border">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Framework Enables</h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            ai-agent-eval-harness makes evaluation reproducible and transparent.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-glass-border to-transparent -translate-y-12"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mb-6 border border-glass-border shadow-xl group hover:border-accent-green transition-colors">
                <step.icon className="w-8 h-8 text-accent-green" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent-blue rounded-full flex items-center justify-center text-[10px] font-bold">
                  {i + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-6">
                {step.description}
              </p>
              {i < steps.length - 1 && (
                <div className="md:hidden w-px h-12 bg-glass-border my-4"></div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
          <button className="flex items-center gap-2 text-accent-green font-bold hover:gap-3 transition-all">
            Explore the Framework <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
