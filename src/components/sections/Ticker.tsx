import { } from 'lucide-react'; // Removing unused icons

const Ticker = () => {

  return (
    <div className="bg-bg-darker border-y border-glass-border py-4 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg-darker to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-darker to-transparent z-10"></div>
      
      <div className="flex animate-ticker whitespace-nowrap">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center">
            <span className="text-[10px] font-mono text-text-muted uppercase tracking-[0.3em] pl-12 pr-4 italic">
              Trusted by:
            </span>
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
  );
};

export default Ticker;
