import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Zap, Layers, Cpu, Search } from 'lucide-react';

export default function Product() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="version-badge mb-4">Core Platform</span>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
            The Infrastructure for <span className="text-gradient">Agent Reliability</span>
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Everything you need to build, test, and deploy AI agents that are actually production-ready.
          </p>
        </motion.div>

        {/* Feature Sections */}
        <div className="space-y-32">
          {/* Tracing Section */}
          <div id="tracing" className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-accent-blue/10 text-accent-blue">
                  <Activity className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Precision Tracing</h2>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Visualize what your agents <span className="text-accent-blue">actually</span> do.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                AgentEval provides deep visibility into the "thought process" of your agents. Monitor tool orchestrations, context injections, and latent state transitions as they happen.
              </p>
              <ul className="space-y-4">
                {[
                  'Real-time execution visualization',
                  'Latency analysis per tool call',
                  'Token usage attribution',
                  'Historical replay and debugging'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-blue"></div>
                    <span className="text-text-primary/80 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-bg-dark/50 to-accent-blue/5 p-8 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-accent-blue/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-accent-blue/10 transition-colors"></div>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-bg-dark/80 border border-white/5 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent-blue animate-pulse"></div>
                    <span className="text-sm font-mono opacity-60">agent.think()</span>
                  </div>
                  <span className="text-xs font-mono text-accent-blue">42ms</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-bg-dark/80 border border-white/5 ml-8 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent-green"></div>
                    <span className="text-sm font-mono opacity-60">tool:search_web</span>
                  </div>
                  <span className="text-xs font-mono text-accent-green">1.2s</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-bg-dark/80 border border-white/5 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                    <span className="text-sm font-mono opacity-60">agent.respond()</span>
                  </div>
                  <span className="text-xs font-mono text-purple-400">120ms</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Evals Section */}
          <div id="evals" className="grid lg:grid-cols-2 gap-16 items-center lg:flex-row-reverse">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:order-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-accent-green/10 text-accent-green">
                  <Zap className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Holistic Evals</h2>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Evaluate what <span className="text-accent-green">matters</span>.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Metric-driven evaluation beyond basic accuracy. Test for hallucinations, security vulnerabilities, and adherence to specific brand guidelines or business logic.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Accuracy', val: '98.2%' },
                  { label: 'Safety', val: '100%' },
                  { label: 'Latency', val: '800ms' },
                  { label: 'Cost', val: '$0.02' }
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded-xl border border-white/10 bg-white/5">
                    <div className="text-xs text-text-secondary uppercase tracking-widest mb-1 italic">{stat.label}</div>
                    <div className="text-2xl font-bold text-accent-green">{stat.val}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:order-1 relative rounded-2xl border border-white/10 bg-gradient-to-br from-bg-dark/50 to-accent-green/5 p-8 overflow-hidden group"
            >
               <div className="flex flex-col gap-4">
                 {[1, 2, 3].map((item) => (
                   <div key={item} className="flex gap-4 p-4 rounded-lg bg-bg-dark/60 border border-white/5">
                     <div className="w-12 h-12 rounded bg-white/5 flex items-center justify-center shrink-0">
                       <Search className="text-text-secondary w-5 h-5" />
                     </div>
                     <div className="flex-1 space-y-2">
                       <div className="h-2 w-3/4 bg-white/10 rounded"></div>
                       <div className="h-2 w-1/2 bg-white/5 rounded"></div>
                     </div>
                     <div className="flex flex-col items-end gap-1">
                       <div className="text-xs font-mono text-accent-green font-bold">PASS</div>
                       <div className="text-[10px] text-text-secondary">99.8% match</div>
                     </div>
                   </div>
                 ))}
               </div>
            </motion.div>
          </div>

          {/* Governance Section */}
          <div id="governance" className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-purple-400/10 text-purple-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Enterprise Governance</h2>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Sleep safe with <span className="text-purple-400">full control</span>.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Define the boundaries for your agents. Implement RAG security, tool-use restrictions, and human-in-the-loop approvals for sensitive operations.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Layers className="text-purple-400 w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">RAG Policy Engine</h4>
                    <p className="text-sm text-text-secondary">Prevent data leakage by enforcing document-level permissions.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Cpu className="text-purple-400 w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Tool Sandbox</h4>
                    <p className="text-sm text-text-secondary">Restrict agent capabilities to designated safe environments.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-white/20 bg-bg-dark p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-purple-400" />
                  <span className="font-bold">Security Monitor</span>
                </div>
                <span className="text-xs px-2 py-1 rounded bg-accent-green/20 text-accent-green font-bold">ACTIVE</span>
              </div>
              <div className="space-y-4">
                <div className="p-3 rounded bg-red-400/10 border border-red-400/20 flex items-center justify-between">
                  <span className="text-xs font-mono text-red-400">BLOCKED: SQL_INJECTION_ATTEMPT</span>
                  <span className="text-[10px] text-red-400/60 font-mono">10:42 PM</span>
                </div>
                <div className="p-3 rounded bg-accent-green/10 border border-accent-green/20 flex items-center justify-between">
                  <span className="text-xs font-mono text-accent-green">AUTHORIZED: API_REACHOUT</span>
                  <span className="text-[10px] text-accent-green/60 font-mono">10:45 PM</span>
                </div>
                 <div className="p-3 rounded bg-accent-green/10 border border-accent-green/20 flex items-center justify-between">
                  <span className="text-xs font-mono text-accent-green">AUTHORIZED: STATE_TRANSITION</span>
                  <span className="text-[10px] text-accent-green/60 font-mono">10:47 PM</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
