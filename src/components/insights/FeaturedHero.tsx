import { motion } from 'framer-motion';
import { Shield, BarChart3, Users, Clock } from 'lucide-react';

interface FeaturedHeroProps {
  eyebrow?: string;
  title?: string;
  sub?: string;
  onAction?: () => void;
}

/**
 * 03 — Featured hero banner — full-width with a live stats panel on the right side
 */
export const FeaturedHero = ({
  eyebrow = "Global Research Report",
  title = "Model Wars: Benchmark Report 2026",
  sub = "The industry's most comprehensive analysis of LLM reliability, safety, and performance across 50,000+ real-world agentic scenarios.",
  onAction
}: FeaturedHeroProps) => {
  const stats = [
    { label: "Models tested", val: "24", icon: Shield, color: "text-accent-cyan" },
    { label: "Scenarios", val: "50k+", icon: BarChart3, color: "text-accent-green-bright" },
    { label: "Industry packs", val: "12", icon: Users, color: "text-accent-indigo" },
    { label: "Release date", val: "Q1 2026", icon: Clock, color: "text-accent-amber" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative w-full rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-bg-dark to-accent-indigo/10 overflow-hidden"
    >
      <div className="grid lg:grid-cols-5 items-center">
        {/* Left: Content */}
        <div className="lg:col-span-3 p-10 lg:p-16 space-y-8">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent-indigo mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo shrink-0" />
              {eyebrow}
            </div>
            <h2 className="font-display font-extra-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight">
              {title.split(':')[0]}: <br />
              <span className="text-accent-indigo italic">{title.split(':')[1]}</span>
            </h2>
          </div>
          
          <p className="text-lg text-text-secondary leading-relaxed max-w-xl">
            {sub}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onAction}
              className="btn btn-primary px-8 py-4 text-base font-bold shadow-[0_0_30px_rgba(0,232,122,0.2)]"
            >
              Get Full Access
            </button>
            <button className="btn btn-secondary px-8 py-4 text-base font-bold border border-white/10 hover:border-accent-indigo">
              View Methodology
            </button>
          </div>
        </div>
        
        {/* Right: Stats Panel */}
        <div className="lg:col-span-2 p-10 lg:p-16 bg-white/5 backdrop-blur-sm border-l border-white/10">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted mb-8">Live Benchmark Stats</div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl bg-bg-dark/60 border border-white/5 group hover:border-white/20 transition-all">
                <div className={`p-2 rounded-lg bg-white/5 ${stat.color} w-fit mb-4`}>
                  <stat.icon className="w-4 h-4" />
                </div>
                <div className="text-2xl font-bold font-mono text-white mb-1">{stat.val}</div>
                <div className="text-[10px] uppercase tracking-wider text-text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 pt-10 border-t border-white/5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-muted">Benchmark coverage</span>
              <span className="text-accent-green-bright font-mono font-bold">98.2%</span>
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full mt-3 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '98.2%' }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="h-full bg-accent-green-bright"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-12 text-accent-indigo/5 pointer-events-none">
        <Shield className="w-96 h-96 -rotate-12 translate-x-24 -translate-y-24" />
      </div>
    </motion.div>
  );
};
