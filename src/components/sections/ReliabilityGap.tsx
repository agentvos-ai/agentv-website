import React from 'react';
import { Shield as ShieldIcon } from 'lucide-react';

const ReliabilityGap = () => {
  return (
    <section className="py-24 bg-bg-darker relative overflow-hidden">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Closing the <span className="text-accent-orange">Reliability Gap</span></h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            From fragmented agent behavior to structured, deterministic operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-glass-border rounded-2xl overflow-hidden border border-glass-border">
          {/* Before: Chaos */}
          <div className="bg-bg-dark p-12 relative flex flex-col justify-center min-h-[400px]">
            <div className="absolute inset-0 opacity-20">
              {/* Random particles */}
              {Array.from({ length: 20 }).map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-1 h-1 bg-red-400 rounded-full blur-[1px]"
                  style={{ 
                    top: `${Math.random() * 100}%`, 
                    left: `${Math.random() * 100}%`,
                    opacity: Math.random()
                  }}
                ></div>
              ))}
            </div>
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/30">
                <div className="w-6 h-6 border-2 border-red-500 border-dashed rounded-full animate-spin"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-red-100">The Chaos</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                Stochastic outputs, hallucinatory tool usage, and untraceable multi-agent handoffs. Large-scale deployments fail in silence.
              </p>
              <ul className="mt-8 space-y-3 text-left max-w-xs mx-auto text-xs text-red-200/60 font-mono">
                <li>✖ SILENT_FAILURES</li>
                <li>✖ OVERTOKEN_LOOPS</li>
                <li>✖ DATA_LEAKAGE</li>
              </ul>
            </div>
          </div>

          {/* After: AgentEval */}
          <div className="bg-bg-dark p-12 relative flex flex-col justify-center min-h-[400px] group overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_hsl(var(--accent-green))_0%,_transparent_70%)]"></div>
            
            {/* Structured Grid */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10 group-hover:opacity-20 transition-opacity">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border-[0.5px] border-accent-green"></div>
              ))}
            </div>

            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-accent-green/50">
                <ShieldIcon className="w-8 h-8 text-accent-green" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">The AgentEval Way</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Deterministic governance through the AES engine. Real-time drift tracking, secure sandboxing, and verifiable agent traces.
              </p>
              <ul className="mt-8 space-y-3 text-left max-w-xs mx-auto text-xs text-accent-green font-mono">
                <li>✔ DETERMINISTIC_AES</li>
                <li>✔ SMART_TRIAGE</li>
                <li>✔ SECURE_SANDBOX</li>
              </ul>
            </div>
            
            {/* Highlight line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent-green"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReliabilityGap;
