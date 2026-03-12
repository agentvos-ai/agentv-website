import { } from 'lucide-react'; // Removing unused icons

const Ticker = () => {

  return (
    <div className="bg-bg-darker border-y border-glass-border py-4 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg-darker to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-darker to-transparent z-10"></div>
      
      <div className="flex animate-ticker whitespace-nowrap">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center">
            <span className="text-sm font-mono text-text-muted uppercase tracking-[0.3em] px-12">
              Trusted by: <span className="text-white font-bold ml-2">AI Startups</span>
            </span>
            <span className="text-white/20">•</span>
            <span className="text-sm font-mono text-text-muted uppercase tracking-[0.3em] px-12">
              <span className="text-white font-bold">Research Labs</span>
            </span>
            <span className="text-white/20">•</span>
            <span className="text-sm font-mono text-text-muted uppercase tracking-[0.3em] px-12">
              <span className="text-white font-bold">Enterprise AI Teams</span>
            </span>
            <span className="text-white/20">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
