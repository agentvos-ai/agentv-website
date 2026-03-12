import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Layers, Cpu, MousePointer2 } from 'lucide-react';

export default function Solution() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="version-badge mb-4">The Solution</span>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
            Engineered for <span className="text-gradient">Open Core Trust</span>
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            AgentEval follows an Open Core model: providing a robust, open-source evaluation engine for researchers and developers, while delivering high-assurance governance for the global enterprise.
          </p>
        </motion.div>

        {/* Feature Sections */}
        <div className="space-y-32">
          {/* Zero-Touch Section */}
          <div id="zero-touch" className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-accent-green/10 text-accent-green">
                  <MousePointer2 className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Zero-Touch Integration</h2>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Evaluate without <span className="text-accent-green">code changes</span>.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Our "Zero-Touch" architecture allows you to attach AgentEval to any existing agentic workflow. No SDK instrumentation required for baseline tracing—just connect your adapter and start measuring.
              </p>
              <ul className="space-y-4">
                {[
                  'Attach to any LangChain or AutoGPT flow',
                  'Universal adapter discovery protocol',
                  'Instant metric extraction',
                  'Shadow-mode evaluation in production'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-green"></div>
                    <span className="text-text-primary/80 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-bg-dark/50 to-accent-green/5 p-8 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-accent-green/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
              <div className="relative font-mono text-sm space-y-2">
                <div className="text-text-muted"># Attach AgentEval to running process</div>
                <div className="flex gap-2">
                  <span className="text-accent-blue">$</span>
                  <span className="text-white">agenteval attach --pid 4208</span>
                </div>
                <div className="text-accent-green mt-4">✓ Monitoring active...</div>
                <div className="text-accent-green">✓ Brahma Tracing initialized</div>
                <div className="text-accent-green">✓ Capturing transition events</div>
              </div>
            </motion.div>
          </div>

          {/* Brahma Tracing Section */}
          <div id="brahma" className="grid lg:grid-cols-2 gap-16 items-center lg:flex-row-reverse">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:order-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-accent-blue/10 text-accent-blue">
                  <Activity className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Brahma Engine</h2>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">The world's first <span className="text-accent-blue">true agent tracer</span>.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Most tracers only see I/O. Brahma sees the latent thought process. Every token, every state transition, and every internal decision is captured in high-fidelity execution graphs.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Sampling Rate', val: '1ms' },
                  { label: 'Overhead', val: '< 0.1%' },
                  { label: 'State Depth', val: 'Infinite' },
                  { label: 'Recall', val: '100%' }
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded-xl border border-white/10 bg-white/5">
                    <div className="text-xs text-text-secondary uppercase tracking-widest mb-1 italic">{stat.label}</div>
                    <div className="text-2xl font-bold text-accent-blue">{stat.val}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:order-1 relative rounded-2xl border border-white/10 bg-bg-dark/50 p-6 overflow-hidden"
            >
              <div className="space-y-4">
                 <div className="h-4 w-full bg-white/5 rounded animate-pulse"></div>
                 <div className="h-4 w-5/6 bg-white/5 rounded animate-pulse delay-75"></div>
                 <div className="h-4 w-4/6 bg-accent-blue/20 rounded border border-accent-blue/30"></div>
                 <div className="h-4 w-full bg-white/5 rounded animate-pulse delay-150"></div>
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
                <h2 className="text-3xl font-bold">Enterprise Guardrails</h2>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Governance <span className="text-purple-400">at scale</span>.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Define the boundaries for your agents. Implement RAG security, tool-use restrictions, and human-in-the-loop approvals for sensitive operations.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Layers className="text-purple-400 w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">RAG Policy Engine</h4>
                    <p className="text-sm text-text-secondary">Enforce document-level permissions at the retrieval step.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Cpu className="text-purple-400 w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Adaptive Sandbox</h4>
                    <p className="text-sm text-text-secondary">Automatically restrict agent capabilities based on real-time threat detection.</p>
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
              {/* Security Monitor UI */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-purple-400" />
                  <span className="font-bold">Security Monitor</span>
                </div>
                <span className="text-xs px-2 py-1 rounded bg-accent-green/20 text-accent-green font-bold">ACTIVE</span>
              </div>
              <div className="space-y-3">
                 {[
                   { label: 'Tool Usage', status: 'Blocked', color: 'text-red-400', sub: 'Unauthorized Python exec' },
                   { label: 'Data Leakage', status: 'Clean', color: 'text-accent-green', sub: 'PII scrubbing active' },
                   { label: 'Budget Cap', status: 'Nominal', color: 'text-accent-green', sub: '$1.42 / $10.00' },
                 ].map((row) => (
                    <div key={row.label} className="p-3 rounded bg-white/5 border border-white/5 flex items-center justify-between">
                       <div>
                          <div className="text-xs font-bold">{row.label}</div>
                          <div className="text-[10px] text-text-secondary">{row.sub}</div>
                       </div>
                       <div className={`text-xs font-bold ${row.color}`}>{row.status}</div>
                    </div>
                 ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
