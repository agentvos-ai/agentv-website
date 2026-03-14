import { motion } from 'framer-motion';
import { Trophy, ArrowRight, ExternalLink } from 'lucide-react';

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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-bold uppercase tracking-wider mb-4">
            <Trophy className="w-3 h-3" /> The First Public Benchmark
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter">
            The Leaderboard
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Join the first cohort. Run your agent on the benchmark and get a public scorecard.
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
                  pack.status === 'Live' ? 'bg-accent-green/10 text-accent-green' : 'bg-accent-blue/10 text-accent-blue'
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

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 p-10 rounded-3xl bg-surface/50 border border-white/5">
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-bold mb-2">Ready to benchmark?</h4>
            <p className="text-text-secondary text-sm">Join 20+ teams in the initial evaluation cohort.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => window.location.href = '/contact'}
              className="btn btn-primary px-8 py-3"
            >
              Submit Your Agent
            </button>
            <button 
              onClick={() => window.location.hash = 'leaderboard'}
              className="btn btn-secondary flex items-center gap-2 px-8 py-3"
            >
              View Leaderboard <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leaderboard;
