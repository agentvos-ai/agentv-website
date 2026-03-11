import React from 'react';
import { ArrowRight, Search, Zap, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Discover & Analyze",
      description: "Connect your repo or production logs. AgentEval automatically identifies agent behavior patterns and generates AES-compliant test cases."
    },
    {
      icon: Zap,
      title: "Simulate & stress-test",
      description: "Run thousands of multi-turn scenarios in our hardened sandbox. Inject adversarial prompts and edge cases to identify failure modes."
    },
    {
      icon: CheckCircle,
      title: "Verify & Deploy",
      description: "Get deterministic reliability scores. Deploy with confidence knowing your multi-agent system follows defined governance policies."
    }
  ];

  return (
    <section className="py-24 bg-bg-dark border-t border-glass-border">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            The three steps to engineering enterprise-grade agentic reliability.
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
            Start Technical Walkthrough <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
