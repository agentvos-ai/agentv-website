import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Download, Share2, ChevronRight, BarChart3, AlertTriangle, Info } from 'lucide-react';
import ModelWarsTable from '../components/ui/ModelWarsTable';
import FailureHeatmap from '../components/ui/FailureHeatmap';
import MethodologyPanel from '../components/ui/MethodologyPanel';

export type RankingTab = 'global' | 'industries' | 'use-cases';

export default function ModelWars() {
  const [activeTab, setActiveTab] = useState<RankingTab>('global');

  return (
    <div className="pt-32 pb-24 min-h-screen bg-bg-dark">
      {/* Hero Section */}
      <section className="container mb-24 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-indigo/5 blur-[120px] rounded-full -translate-y-1/2"></div>
        
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8 shadow-[0_0_20px_rgba(239,68,68,0.1)]"
          >
            <AlertTriangle className="w-3.5 h-3.5" /> Live Benchmarking Arena
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-tight">
            Model Wars: Which <span className="text-gradient">AI Agents Survive</span> Real-World Scenarios?
          </h1>
          
          <p className="text-xl text-text-secondary leading-relaxed max-w-2xl mb-10">
            Independent, multi-dimensional evaluation of the world's leading agentic models. No vibe checks—just raw, verifiable performance data.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="btn btn-primary bg-red-600 hover:bg-red-700 text-white border-red-500 px-8 py-3.5 font-black uppercase tracking-widest flex items-center gap-2">
              Join the Wars <ChevronRight className="w-5 h-5" />
            </button>
            <button className="btn btn-secondary px-8 py-3.5 font-black uppercase tracking-widest flex items-center gap-2">
              <Download className="w-5 h-5" /> Download Datasets
            </button>
          </div>
        </div>
      </section>

      {/* Main Leaderboard Section */}
      <section className="container mb-32">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <Trophy className="text-accent-yellow w-8 h-8" />
              {activeTab === 'global' ? 'Global Rankings' : activeTab === 'industries' ? 'Industry Performance' : 'Use-Case Efficiency'}
            </h2>
            <p className="text-text-secondary">Updated weekly based on 5,000+ industrial scenarios.</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
            {(['global', 'industries', 'use-cases'] as RankingTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all ${
                  activeTab === tab 
                    ? 'bg-bg-darker text-white border-white/5 shadow-lg' 
                    : 'text-text-muted hover:text-white border-transparent'
                }`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card overflow-hidden border-white/5 bg-slate-900/40 p-0">
          <ModelWarsTable activeTab={activeTab} />
        </div>
      </section>

      {/* Insights Section */}
      <section className="container mb-32 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <BarChart3 className="text-accent-blue w-8 h-8" />
            Failure Analysis
          </h2>
          <div className="glass-card bg-slate-900/40 p-8 border-white/5">
            <FailureHeatmap />
          </div>
        </div>
        
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Info className="text-accent-indigo w-8 h-8" />
            Methodology
          </h2>
          <MethodologyPanel />
        </div>
      </section>

      {/* Social & Sharing */}
      <section className="container">
        <div className="p-12 rounded-[3rem] bg-gradient-to-br from-accent-indigo/10 to-transparent border border-white/5 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-accent-indigo/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <h2 className="text-4xl font-bold mb-6">Want to prove your model's dominance?</h2>
          <p className="text-xl text-text-secondary mb-10 max-w-2xl mx-auto">
            Get certified by AgentEval and earn your Fintech Reliability badge. Trusted by procurement teams worldwide.
          </p>
          <div className="flex flex-center justify-center gap-6">
            <button className="btn btn-primary px-10 py-4 font-black uppercase tracking-widest">Submit for Audit</button>
            <button 
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: 'AgentEval Model Wars',
                    text: 'Check out the latest AI agent rankings on AgentEval!',
                    url: window.location.href,
                  });
                } else {
                  alert('Share URL: ' + window.location.href);
                }
              }}
              className="btn btn-secondary px-6 py-4 flex items-center gap-2 group"
            >
              <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform" /> Share Results
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
