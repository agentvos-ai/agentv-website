import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Zap, Terminal, ChevronRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Features = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: "Pluggable Adapters",
      icon: Terminal,
      content: (
            <div className="bg-bg-darker rounded-lg p-6 font-mono text-[11px] h-64 overflow-hidden border border-glass-border">
          <div className="flex gap-2 mb-4 border-b border-glass-border pb-2">
            <div className="w-4 h-4 rounded-full bg-accent-green/20"></div>
            <span className="text-accent-green">pip install eval-harness</span>
          </div>
          <div className="space-y-1">
            <div className="text-accent-blue">eval-harness doctor</div>
            <div className="text-text-muted mt-2">✓ Environment: Python 3.14 detected</div>
            <div className="text-text-muted">✓ Protocols: OpenAI, LangGraph, AutoGen</div>
            <div className="text-accent-blue mt-2">eval-harness quickstart --attempts 3</div>
            <div className="text-text-muted">Analyzing 'tool-failure-v1' pack...</div>
            <div className="flex justify-between mt-2">
              <span>Metric: [Pass@3]</span>
              <span className="text-accent-green">89.2%</span>
            </div>
            <div className="flex justify-between">
              <span>Metric: [Luna-Judge]</span>
              <span className="text-accent-blue">9.1/10</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Inspect agentic behavior",
      icon: LayoutGrid,
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl font-bold">Flight Recorder</h4>
            <span className="text-xs font-mono text-accent-blue">Real-time Trajectories</span>
          </div>
          <div className="h-48 flex flex-col gap-3">
             <div className="p-3 rounded-lg bg-surface-light/10 border border-white/5 font-mono text-[10px]">
                <div className="text-accent-purple mb-1">[09:42:15] AGENT_REQ {"->"} SearchAPI</div>
                <div className="text-accent-green mb-1">[09:42:16] TOOL_RES {"<-"} "Success"</div>
                <div className="text-accent-blue">[09:42:18] JUDGE_EVAL {"->"} Consistent</div>
             </div>
             <p className="text-[11px] text-text-secondary leading-relaxed">
               Capture latent thought processes and state transitions. Replay every token and tool call in high-fidelity execution graphs.
             </p>
          </div>
        </div>
      )
    },
    {
      title: "Audit-grade reporting",
      icon: Zap,
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xl font-bold text-purple-400">Enterprise Compliance</h4>
            <span className="px-2 py-0.5 rounded bg-purple-400/10 text-purple-400 text-[10px] font-bold">E-09</span>
          </div>
          <ul className="space-y-3">
            {[
              { label: 'WORM Audit Logs', desc: 'Immutable append-only execution history.' },
              { label: 'Trajectory Signing', desc: 'SHA-256 cryptographic proof of run integrity.' },
              { label: 'Compliance Packs', desc: 'Ready-to-go HIPAA, FINRA, and GDPR rubrics.' }
            ].map((item, i) => (
              <li key={i} className="flex gap-3">
                <CheckCircle className="w-4 h-4 text-purple-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider">{item.label}</div>
                  <div className="text-[10px] text-text-muted">{item.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )
    }
  ];

  return (
    <section className="py-24 bg-bg-dark relative overflow-hidden">
      {/* Architect Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute inset-0 bg-gradient-to-b from-bg-dark via-bg-dark/80 to-bg-dark pointer-events-none"></div>
      
      <div className="container relative z-10">
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
             <div className="h-px w-8 bg-accent-blue/40"></div>
             <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue/60 italic">Architectural Overview</span>
          </div>
          <h2 className="text-4xl font-bold mb-6 tracking-tight italic">Pluggable <br /><span className="text-accent-blue text-gradient">Verification</span></h2>
          <p className="text-text-secondary text-lg max-w-2xl leading-relaxed">
            A 100% extensible OS for agent systems. Standardize evaluation with OOTB adapters or build your own high-precision verification modules.
          </p>
        </div>

        <div className="grid lg:grid-cols-[300px_1fr] gap-12 items-start">
          <div className="space-y-3">
            {tabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`w-full group flex items-center gap-4 p-5 rounded-2xl transition-all relative overflow-hidden ${
                  activeTab === i 
                    ? 'bg-surface/50 border border-accent-blue/30 text-white' 
                    : 'text-text-muted hover:text-text-secondary hover:bg-surface/20'
                }`}
              >
                <div className={`relative z-10 p-2 rounded-lg transition-transform group-hover:scale-110 ${activeTab === i ? 'bg-accent-blue/20 text-accent-blue' : 'bg-surface-light/20 text-text-muted'}`}>
                  <tab.icon className="w-5 h-5" />
                </div>
                <div className="relative z-10 flex flex-col items-start">
                  <span className="font-bold text-sm tracking-tight">{tab.title}</span>
                  <span className="text-[9px] uppercase tracking-widest opacity-50 font-bold mt-0.5">Module {i + 1}</span>
                </div>
                {activeTab === i && (
                  <motion.div layoutId="tab-active" className="absolute inset-0 bg-gradient-to-r from-accent-blue/5 to-transparent z-0" />
                )}
              </button>
            ))}
          </div>

          <div className="relative">
            {/* Precision Lines */}
            <div className="absolute -top-6 -left-6 w-12 h-12 border-t border-l border-white/5 pointer-events-none"></div>
            <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b border-r border-white/5 pointer-events-none"></div>
            
            <div className="glass-card min-h-[450px] p-10 relative overflow-hidden rounded-[2.5rem] border-white/5 shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/5 blur-[100px] rounded-full"></div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4, ease: "circOut" }}
                >
                  <div className="mb-10 flex items-center justify-between">
                     <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse"></div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">High-Fidelity Context</span>
                     </div>
                     <div className="text-[10px] font-mono text-text-muted/40 uppercase">System Integrity: 99.9%</div>
                  </div>

                  {tabs[activeTab].content}
                  
                  <div className="mt-12 pt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex gap-10">
                      <div className="space-y-1">
                        <div className="text-[9px] text-text-muted uppercase font-bold tracking-[0.2em]">Release</div>
                        <div className="text-accent-green font-bold text-xs flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-accent-green"></div>
                          GA RELEASE
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[9px] text-text-muted uppercase font-bold tracking-[0.2em]">Protocol</div>
                        <div className="text-accent-blue font-bold text-xs">AES v1.1 VISIONARY</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[9px] text-text-muted uppercase font-bold tracking-[0.2em]">Hash</div>
                        <div className="text-text-muted/60 font-mono text-[9px]">0x8a92...f201</div>
                      </div>
                    </div>
                    <Link 
                      to="/docs" 
                      className="sm:ml-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-accent-blue hover:text-white transition-colors group"
                    >
                      Technical Spec <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
