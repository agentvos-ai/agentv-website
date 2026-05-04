import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Layers, Cpu, MousePointer2, AlertCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import LatentTopography from '../components/ui/LatentTopography';

export default function Solution() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);
  return (
    <div className="min-h-screen pt-32 pb-48 relative overflow-hidden bg-[#08090a] selection:bg-accent-blue/30">
      <LatentTopography />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="version-badge mb-4">The Verification OS</span>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
            Engineered for <span className="premium-gradient-text">Industrial Trust</span>
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed mb-10">
            AgentV follows an Open Core model: providing a robust, open-source evaluation engine for researchers and developers, while delivering high-assurance governance for the global enterprise.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-white/5 border border-white/10 rounded-3xl p-8 mb-12">
            <div>
              <div className="text-4xl font-bold text-white mb-2">91%</div>
              <div className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Industry Adoption</div>
              <p className="text-[10px] text-text-muted/60 mt-1">Teams moving agents to production</p>
            </div>
            <div className="border-y md:border-y-0 md:border-x border-white/10 py-6 md:py-0">
              <div className="text-4xl font-bold text-red-400 mb-2">88%</div>
              <div className="text-[10px] text-red-400/70 uppercase tracking-widest font-bold">Industry Failure</div>
              <p className="text-[10px] text-red-400/40 mt-1">Tasks failing without verification OS</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent-blue mb-2">2%</div>
              <div className="text-[10px] text-accent-blue/70 uppercase tracking-widest font-bold">Enterprise Success</div>
              <p className="text-[10px] text-accent-blue/40 mt-1">Teams automating at scale safely</p>
            </div>
          </div>
          <p className="text-sm italic text-text-muted">2025 was supposed to be the year of AI Agent adoption.</p>
          <p className="text-sm italic text-text-muted">2026 is the year 'vibe checks' are becoming an existential liability.</p>
        </motion.div>

        {/* The 3 DNAs Section */}
        <section className="mb-40">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter premium-gradient-text uppercase italic">The Three <span className="text-accent-neon">DNAs</span></h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">Our architectural foundation for provable agent trust and industrial scale.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Environmental DNA',
                icon: Layers,
                desc: 'Immutable simulation contexts that guarantee results are reproducible, reducing costly trial-and-error in production.',
                color: 'accent-neon'
              },
              {
                title: 'Behavioral DNA',
                icon: Activity,
                desc: 'Granular telemetry that identifies high-value reasoning patterns, allowing teams to optimize for performance and ROI.',
                color: 'accent-blue'
              },
              {
                title: 'Forensic DNA',
                icon: ShieldCheck,
                desc: 'Evidence-driven attestation that builds the stakeholder trust necessary to deploy and scale autonomous operations.',
                color: 'accent-purple'
              }
            ].map((dna, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="glass-card group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-10 text-${dna.color} group-hover:scale-110 transition-transform duration-500`}>
                  <dna.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-6 tracking-tight">{dna.title}</h3>
                <p className="text-base text-text-secondary leading-relaxed">
                  {dna.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-40">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter premium-gradient-text uppercase italic">Scale & <span className="text-accent-blue">Governance</span></h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">Three distinct offerings engineered for transparency, scale, and high-assurance governance.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Background Glows for Cards */}
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-full h-[500px] bg-accent-blue/5 blur-[120px] rounded-full pointer-events-none"></div>

            {[
              {
                title: 'Community (OSS)',
                color: 'accent-neon',
                desc: 'The open-core foundation. A high-fidelity evaluation OS with 5,000+ industrial scenarios to help developers build verifiable AI.',
                features: ['5,000+ Industry Scenarios', 'Core Architecture Hooks', 'Apache 2.0 License'],
                tag: 'TRUST SIGNAL'
              },
              {
                title: 'VaaS (SaaS)',
                color: 'accent-blue',
                desc: 'Verification-as-a-Service provides hosted leaderboards and "Certified by AgentV" badges for model and agent providers.',
                features: ['Hosted Leaderboards', 'Certified Badges', 'Usage-based Pricing'],
                tag: 'PROOF OF PERFORMANCE'
              },
              {
                title: 'Enterprise Edition',
                color: 'accent-purple',
                desc: 'A hardened OS for high-stakes environments featuring WORM logs, air-gapped VPCs, and turn-key ROI acceleration packs.',
                features: ['NIST AI-100-1 Alignment', 'WORM Trust Logging', 'ROI Accelerator Packs'],
                tag: 'HIGH ASSURANCE'
              }
            ].map((flavor, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="glass-card flex flex-col group h-full"
              >
                <div className="flex justify-between items-start mb-10">
                  <div className={`version-badge !text-${flavor.color} !bg-${flavor.color}/5 !border-${flavor.color}/20`}>
                    {flavor.tag}
                  </div>
                </div>
                <h3 className="text-3xl font-black mb-6 text-white group-hover:text-accent-neon transition-colors tracking-tighter">
                  {flavor.title}
                </h3>
                <p className="text-text-secondary text-base leading-relaxed mb-10 flex-grow">
                  {flavor.desc}
                </p>
                <ul className="space-y-5 pt-10 border-t border-white/5">
                  {flavor.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-text-muted group-hover:text-white transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-accent-neon transition-colors"></div>
                      {feat}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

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
                Our "Zero-Touch" architecture allows you to attach AgentV to any existing agentic workflow. No SDK instrumentation required for baseline tracing - just connect your adapter and start measuring.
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
                <div className="text-text-muted"># Initialize 60-second quickstart</div>
                <div className="flex gap-2">
                  <span className="text-accent-blue">$</span>
                  <span className="text-white">agentv quickstart</span>
                </div>
                <div className="text-accent-green mt-4">✓ Monitoring active...</div>
                <div className="text-accent-green">✓ AES Tracing initialized</div>
                <div className="text-accent-green">✓ Capturing transition events</div>
              </div>
            </motion.div>
          </div>

          {/* Tracer Section */}
          <div id="tracer" className="grid lg:grid-cols-2 gap-16 items-center lg:flex-row-reverse">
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
                <h2 className="text-3xl font-bold">Deep Behavioral Tracer</h2>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">The world's first <span className="text-accent-blue">true agent tracer</span>.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Most tracers only see I/O. Our engine sees the latent thought process. Every token, every state transition, and every internal decision is captured in high-fidelity execution graphs.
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

          {/* Failure Taxonomy Section */}
          <div id="diagnostics" className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-accent-red/10 text-accent-red">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Quick Diagnostics</h2>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Automated <span className="text-accent-red">Failure Taxonomy</span>.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Stop manually reading logs. AgentV automatically classifies agentic failures using a standardized taxonomy. Identify root causes in seconds, not hours.
              </p>
              <div className="space-y-4">
                {[
                  { label: 'Hallucination', desc: 'Fabricated tool calls or state data' },
                  { label: 'Tool Misuse', desc: 'Invalid arguments or protocol violations' },
                  { label: 'State Drift', desc: 'Divergence from known ground truth' },
                  { label: 'Policy Violation', desc: 'Breach of enterprise safety constraints' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5">
                    <div>
                      <div className="font-bold text-white">{item.label}</div>
                      <div className="text-xs text-text-muted">{item.desc}</div>
                    </div>
                    <div className="text-accent-red font-mono text-xs">DETECTED</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-white/10 bg-bg-darker p-8 shadow-2xl"
            >
              <div className="font-mono text-xs space-y-4">
                <div className="text-text-muted italic"># Running quick diagnostics...</div>
                <div className="p-4 rounded-lg bg-accent-red/10 border border-accent-red/30">
                  <div className="text-accent-red font-bold mb-2">[FAILURE DETECTED]</div>
                  <div className="text-white">Type: Tool Hallucination (Ref: TH-402)</div>
                  <div className="text-white">Impact: Critical (State Corruption)</div>
                  <div className="text-text-muted mt-2">Reasoning: Agent attempted to invoke "transfer_funds" with a mock account ID not present in the environment sandbox.</div>
                </div>
                <div className="text-accent-neon">Resolution: Update Environmental DNA to include missing mock account shims.</div>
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
                <div className="p-3 rounded-xl bg-accent-purple/10 text-accent-purple">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold">Enterprise Guardrails</h2>
              </div>
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Governance <span className="text-accent-purple">at scale</span>.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Define the boundaries for your agents. Implement RAG security, tool-use restrictions, and human-in-the-loop approvals for sensitive operations.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <ShieldCheck className="text-accent-purple w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Safety Floor Guarantee</h4>
                    <p className="text-sm text-text-secondary">Mandatory aggregate failure if Safety or Security scores fall below 0.5 baseline.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Layers className="text-accent-purple w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">NIST AI-100-1 Alignment</h4>
                    <p className="text-sm text-text-secondary">Deterministic bridge between raw traces and regulatory compliance reports.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Cpu className="text-accent-purple w-6 h-6 shrink-0" />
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
                  <ShieldCheck className="w-5 h-5 text-accent-purple" />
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
