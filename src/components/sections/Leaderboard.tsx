import { motion } from 'framer-motion';
import { Trophy, ArrowRight, FileCheck } from 'lucide-react';

const Leaderboard = () => {
  const packs = [
    {
      title: "RAG Agents",
      metric: "Knowledge Synthesis",
      description: "How well does your agent retrieve and synthesize knowledge across multiple sources?",
      status: "Live",
      participants: 42
    },
    {
      title: "Troubleshooting",
      metric: "Root Cause Accuracy",
      description: "Can your agent diagnose complex technical problems in simulated infrastructure?",
      status: "Cohort Open",
      participants: 18
    },
    {
      title: "Tool-Using",
      metric: "Orchestration Efficiency",
      description: "How effectively does your agent orchestrate multiple API tools to solve a task?",
      status: "Launching Soon",
      participants: 0
    }
  ];

  return (
    <section id="leaderboard" className="py-24 bg-bg-darker relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue/5 blur-[120px] rounded-full"></div>
      
      <div className="container relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-[0_0_20px_rgba(37,99,235,0.1)]">
            <Trophy className="w-3.5 h-3.5" /> The First Public Benchmark
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tighter premium-gradient-text">
            The Leaderboard
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Join the first cohort. Run your agent on the industrial benchmark across 5,000+ scenarios and get a public behavioral scorecard.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {packs.map((pack, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 group hover:border-accent-blue transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold mb-1">{pack.title}</h3>
                  <div className="text-xs text-accent-blue font-mono uppercase tracking-widest">{pack.metric}</div>
                </div>
                <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  pack.status === 'Live' ? 'bg-accent-neon/10 text-accent-neon' : 'bg-accent-blue/10 text-accent-blue'
                }`}>
                  {pack.status}
                </div>
              </div>
              <p className="text-text-muted text-sm leading-relaxed mb-8">
                {pack.description}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <div className="text-xs text-text-secondary">
                  <span className="text-white font-bold">{pack.participants}</span> Agents Submitted
                </div>
                <button 
                  onClick={() => window.location.hash = 'leaderboard'}
                  className="text-accent-blue hover:text-white transition-colors"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 glass-card flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-center md:text-left">
            <h4 className="text-3xl font-bold mb-3 tracking-tight">Build Behavioral Trust</h4>
            <p className="text-text-secondary text-base max-w-md">Join 50+ model vendors in the initial evaluation cohort.</p>
          </div>
          <div className="flex flex-wrap gap-6 shrink-0">
            <button 
              onClick={() => window.location.href = '/contact?type=leaderboard'}
              className="btn btn-primary"
            >
              Submit Model
            </button>
            <button 
              onClick={() => window.location.href = '/contact?type=certification'}
              className="btn btn-secondary flex items-center gap-2"
            >
              Get Certified <FileCheck className="w-4 h-4 text-accent-blue" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leaderboard;
