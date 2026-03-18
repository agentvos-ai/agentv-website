import { } from 'lucide-react'; // Removing unused icons

const Ticker = () => {

  return (
    <div className="bg-bg-darker border-y border-glass-border py-4 overflow-hidden relative group">
      {/* Left fixed label */}
      <div className="absolute left-0 top-0 bottom-0 z-50 flex items-center bg-bg-darker px-8 border-r border-white/5 shadow-[20px_0_40px_rgba(10,15,25,0.9)]">
        <span className="text-[10px] font-black font-mono text-accent-cyan uppercase tracking-[0.3em] italic whitespace-nowrap">
          Trusted by:
        </span>
      </div>

      <div className="flex items-center relative">
        <div className="absolute left-[140px] top-0 bottom-0 w-32 bg-gradient-to-r from-bg-darker to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-darker to-transparent z-10 pointer-events-none"></div>
        
        <div className="flex animate-ticker whitespace-nowrap items-center ml-[140px]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center">
              {[
                "Developers",
                "Product Managers",
                "CTOs & Architects",
                "Head of AI",
                "Security & Compliance",
                "Platform Engineers",
                "ML Ops",
                "System Integrators",
                "AI Researchers",
                "Evaluation Engineers",
                "Reliability Ops",
                "Agentic Startups"
              ].map((entity, j) => (
                <div key={j} className="flex items-center">
                  <span className="text-[10px] font-mono text-text-muted uppercase tracking-[0.3em] px-12 group flex items-center gap-3">
                    <span className="text-white/80 group-hover:text-accent-green transition-colors font-bold whitespace-nowrap">
                      {entity}
                    </span>
                  </span>
                  <span className="text-white/10 text-xs">•</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ticker;
