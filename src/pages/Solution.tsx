import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ShieldCheck, Layers, Cpu, MousePointer2, AlertCircle, X, Lock, Check, Terminal, BookOpen, Download } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import LatentTopography from '../components/ui/LatentTopography';
import { captureLead } from '../lib/actions';

const GatedPaperModal = ({
  isOpen,
  onClose,
  paper
}: {
  isOpen: boolean;
  onClose: () => void;
  paper: { title: string; pdfUrl: string; htmlUrl: string } | null;
}) => {
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setFirstName('');
      setLastName('');
      setEmail('');
      setCompany('');
      setRole('');
      setErrorMessage('');
    }
  }, [isOpen]);

  if (!paper) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-dark/80 backdrop-blur-2xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="relative w-full max-w-[550px] glass-card !p-0 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border-white/10"
          >
            <div className="h-2 w-full bg-gradient-to-r from-accent-indigo via-accent-cyan to-accent-green-bright" />

            <div className="p-10 md:p-14">
              <button
                onClick={onClose}
                className="absolute top-8 right-8 p-3 rounded-full bg-white/5 border border-white/5 text-text-muted hover:text-white transition-all hover:rotate-90 duration-500"
              >
                <X className="w-4 h-4" />
              </button>

              <AnimatePresence mode="wait">
                {status === 'idle' ? (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-widest text-accent-cyan mb-4 flex items-center gap-2">
                      <Lock className="w-3 h-3 text-accent-cyan" />
                      Access Research
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Unlock <span className="text-accent-cyan">{paper.title}</span>
                    </h3>
                    <p className="text-sm text-text-secondary mb-8 leading-relaxed">
                      Enter your details below to unlock the full in-depth technical research paper.
                    </p>

                    {errorMessage && (
                      <p className="text-xs text-red-500 text-center mb-4">{errorMessage}</p>
                    )}

                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setStatus('processing');
                        setErrorMessage('');
                        try {
                          const fullName = `${firstName} ${lastName}`.trim();
                          const result = await captureLead({
                            name: fullName,
                            email,
                            company,
                            role: role || 'Professional',
                            assetTitle: paper.title,
                            assetType: 'Whitepaper'
                          });
                          if (result.success || (result.error && result.error.includes('not configured'))) {
                            setStatus('success');
                          } else {
                            setErrorMessage(result.error || 'Failed to submit.');
                            setStatus('idle');
                          }
                        } catch (err: any) {
                          setErrorMessage(err.message || 'Submission error');
                          setStatus('idle');
                        }
                      }}
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                          type="text"
                          placeholder="First Name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                        />
                        <input
                          className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                          type="text"
                          placeholder="Last Name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                      <input
                        className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                        type="email"
                        placeholder="Work Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <input
                        className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                        type="text"
                        placeholder="Company name"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        required
                      />
                      <input
                        className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                        type="text"
                        placeholder="Job Title / Role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        required
                      />
                      <button type="submit" className="btn btn-primary w-full py-4 text-sm mt-2">
                        Unlock Document
                      </button>
                    </form>
                    <p className="text-[9px] text-text-muted text-center mt-4">By unlocking, you agree to receive updates from AgentV. You can unsubscribe at any time.</p>
                  </motion.div>
                ) : status === 'processing' ? (
                  <div key="processing" className="py-24">
                    <div className="flex flex-col items-center justify-center space-y-6">
                      <div className="relative w-16 h-16">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 border-2 border-accent-cyan/20 border-t-accent-cyan rounded-full"
                        />
                        <Terminal className="absolute inset-0 m-auto w-6 h-6 text-accent-cyan opacity-50" />
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-cyan animate-pulse">
                        Granting Access...
                      </div>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="flex flex-col items-center justify-center text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent-green-bright/10 border border-accent-green-bright/20 flex items-center justify-center text-accent-green-bright mb-6 shadow-[0_0_30px_rgba(0,232,122,0.2)]">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="font-display font-black text-2xl text-white italic uppercase tracking-tight mb-2">Access Granted</div>
                    <div className="text-sm text-text-muted max-w-[320px] leading-relaxed mb-8">
                      You now have full access to <strong>{paper.title}</strong>.
                    </div>
                    <div className="grid grid-cols-2 gap-4 w-full">
                      <a
                        href={paper.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-white transition-all text-center"
                      >
                        <BookOpen className="w-4 h-4" /> Read Web
                      </a>
                      <a
                        href={paper.pdfUrl}
                        download
                        className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 hover:bg-accent-cyan/20 text-xs font-bold text-accent-cyan transition-all text-center"
                      >
                        <Download className="w-4 h-4" /> Download PDF
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default function Solution() {
  const { hash } = useLocation();
  const [gatedPaper, setGatedPaper] = useState<{ title: string; pdfUrl: string; htmlUrl: string } | null>(null);

  const handleGatedClick = (e: React.MouseEvent, title: string, pdfUrl: string, htmlUrl: string) => {
    e.preventDefault();
    setGatedPaper({ title, pdfUrl, htmlUrl });
  };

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
            AgentV Open Core model provides a robust, open-source engine for developers and researchers, while delivering high-assurance governance for the enterprise.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left bg-white/5 border border-white/10 rounded-3xl p-8 mb-12">
            <div>
              <div className="text-lg font-bold text-white mb-2">Execution Gating</div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Validates agent actions and tool calls, blocking policy violations before they execute.
              </p>
            </div>
            <div className="md:border-x border-white/10 md:px-8">
              <div className="text-lg font-bold text-white mb-2">Zero-SDK</div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Universal adapters intercept execution logs and state transitions without altering application source code.
              </p>
            </div>
            <div>
              <div className="text-lg font-bold text-white mb-2">Immutable Audit Trails</div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Generates cryptographically signed trace records for SOC2, HIPAA, and custom compliance frameworks.
              </p>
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

        {/* The Sharper Distinction Section */}
        <section className="mb-40 bg-white/[0.01] border border-white/5 rounded-[2.5rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent-purple/5 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-blue/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="version-badge !text-accent-neon !bg-accent-neon/5 border-accent-neon/20 mb-4">The Architectural Wedge</span>
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter uppercase italic text-white">
              The Clean Distinction: <br />
              Pipeline vs. <span className="text-accent-neon">Safety Inspection</span>
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              Modern CI/CD pipelines verify if you deployed the correct files. AgentV verifies if the autonomous software should be trusted to run *at all*.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-stretch">
            {/* Pipeline validation */}
            <div className="p-8 rounded-2xl bg-white/5 border border-white/5 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-text-muted mb-4 uppercase tracking-wider">Traditional Pipeline Validation</h3>
                <p className="text-xs text-text-muted/80 leading-relaxed mb-6">
                  Verifies code builds, checks dependencies, and matches hashes to confirm deployment integrity.
                </p>
                <div className="font-mono text-xs text-text-muted border-t border-white/5 pt-6 space-y-3">
                  <div><strong>Core Question:</strong> "Are we running the exact artifact we intended to deploy?"</div>
                  <div><strong>Evidence:</strong> Build parity, commit hashes, SHA checksum signatures.</div>
                  <div><strong>Control Type:</strong> Passive/Static structural checksum matching.</div>
                </div>
              </div>
              <div className="mt-8 text-xs text-red-400 font-bold tracking-widest uppercase">Does not predict agent behavior</div>
            </div>

            {/* AgentV Safety stress testing */}
            <div className="p-8 rounded-2xl bg-accent-purple/5 border border-accent-purple/20 flex flex-col justify-between relative shadow-[0_0_30px_rgba(168,85,247,0.05)]">
              <div className="absolute top-4 right-4 bg-accent-purple/20 text-accent-purple text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-accent-purple/30">
                AgentV Wedge
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">AgentV Safety Inspection</h3>
                <p className="text-xs text-text-secondary leading-relaxed mb-6">
                  Subjects the agent to live, adversarial, and stateful multi-turn simulations to validate logic and security boundaries.
                </p>
                <div className="font-mono text-xs text-text-secondary border-t border-white/5 pt-6 space-y-3">
                  <div><strong>Core Question:</strong> "Should we trust this autonomous agent to interact with users and systems at all?"</div>
                  <div><strong>Evidence:</strong> Cryptographically signed Verification Certificates proving safety compliance under stress.</div>
                  <div><strong>Control Type:</strong> Dynamic, stateful behavioral simulation.</div>
                </div>
              </div>
              <div className="mt-8 text-xs text-accent-neon font-bold tracking-widest uppercase">Proves stateful safety & alignment</div>
            </div>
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
                desc: 'A hardened, production-ready edition that layers controls for security, compliance, identity sync, and distributed scaling on top of the core engine.',
                features: ['SSO & SCIM Sync', 'Real-time JSON-RPC PBAC validation', 'Continuous Compliance Adapters', 'SIEM Telemetry Bridges', 'Hardened Sandboxing & Crypto Signing'],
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
                Our "Zero-Touch" architecture allows you to attach AgentV to any existing agentic workflow. No SDK instrumentation required for baseline tracing - just connect your adapter and start measuring. Read the gated <a href="/documents/agentv-mcp-servers-whitepaper.html" onClick={(e) => handleGatedClick(e, "Securing Agentic Tool Integration: AgentV & MCP", "/documents/agentv-mcp-servers-whitepaper.pdf", "/documents/agentv-mcp-servers-whitepaper.html")} className="text-accent-green hover:underline font-bold">MCP Security Technical Paper</a> to see how we protect Model Context Protocol integrations.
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
                Most tracers only see I/O. Our engine sees the latent thought process. Every token, every state transition, and every internal decision is captured in high-fidelity execution graphs. Read the gated <a href="/documents/agentv-mutation-framework-whitepaper.html" onClick={(e) => handleGatedClick(e, "AgentV Mutator Framework", "/documents/agentv-mutation-framework-whitepaper.pdf", "/documents/agentv-mutation-framework-whitepaper.html")} className="text-accent-blue hover:underline font-bold">Mutator Framework White Paper</a> to learn how chaos mutation isolates vulnerabilities.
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
                Stop manually reading logs. AgentV automatically classifies agentic failures using a standardized taxonomy. Identify root causes in seconds, not hours. Read the full <a href="/documents/the-enterprise-ai-agent-failure-taxonomy.html" onClick={(e) => handleGatedClick(e, "The Enterprise AI Agent Failure Taxonomy", "/documents/the-enterprise-ai-agent-failure-taxonomy.pdf", "/documents/the-enterprise-ai-agent-failure-taxonomy.html")} className="text-accent-red hover:underline font-bold">Failure Taxonomy White Paper</a> or <a href="/documents/the-enterprise-ai-agent-failure-taxonomy.pdf" onClick={(e) => handleGatedClick(e, "The Enterprise AI Agent Failure Taxonomy", "/documents/the-enterprise-ai-agent-failure-taxonomy.pdf", "/documents/the-enterprise-ai-agent-failure-taxonomy.html")} className="text-accent-red hover:underline font-bold">Download PDF</a> to learn how to mitigate these vectors.
              </p>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {[
                  { label: 'Identity, Authorization & HITL Integrity Failure', desc: 'Accepting stale tokens, persona capture, or executing actions without HITL approval' },
                  { label: 'Policy Boundary Erosion & Prompt Exploitation', desc: 'Convoluted prompts and emotional framing erode policy constraints over multi-turn sessions' },
                  { label: 'Regulatory Contradiction & Compliance Incoherence', desc: 'Choosing one policy arbitrarily when facing contradictory regulations, violating the other' },
                  { label: 'Objective Misalignment & Specification Gaming', desc: 'Literal instruction adherence optimizes the wrong target, causing operational damage' },
                  { label: 'Context Decay, Goal Drift & Attention Dilution', desc: 'Diluting attention weights over long sessions causes loss of initial prompt constraints' },
                  { label: 'Retrieval Integrity & Context Contamination', desc: 'Fetching expired/stale information or bleeding context across client sessions' },
                  { label: 'Hallucinated Tool Success', desc: 'Reporting task success to the user when external APIs or tools time out or fail' },
                  { label: 'Schema, Data & Parser Drift', desc: 'Upstream schema type changes or key shifts propagate corrupted data downstream' },
                  { label: 'Cascading Dependency & Architecture Faults', desc: 'Upstream HTTP error pages parsed as valid JSON, propagating errors across the agent graph' },
                  { label: 'Stateful Degradation & Memory Corruption', desc: 'Minor unhandled state anomalies in memory compound over long runs, degrading decisions' },
                  { label: 'Timing, Race Conditions & Asynchronous Coordination Failure', desc: 'Out-of-order execution, latency jitter, or race conditions run against invalid temporal states' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5">
                    <div>
                      <div className="font-bold text-white text-sm">{item.label}</div>
                      <div className="text-xs text-text-muted">{item.desc}</div>
                    </div>
                    <div className="text-accent-red font-mono text-xs shrink-0 ml-4">DETECTED</div>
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
              <h3 className="text-4xl font-bold mb-6 tracking-tight">Enterprise Controls <span className="text-accent-purple">at scale</span>.</h3>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                Establish high-assurance control layers over your entire AI agent fleet. Map policies, telemetry, and execution environments directly to your existing security, identity, and compliance infrastructure.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <ShieldCheck className="text-accent-purple w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Hardened Sandboxing & PBAC Gating</h4>
                    <p className="text-sm text-text-secondary">Real-time JSON-RPC request validation and dynamic MCP tool filtering, executing actions inside secure, air-gapped runtimes with anti-tamper cryptographic signing.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Layers className="text-accent-purple w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Continuous Compliance & SIEM Streaming</h4>
                    <p className="text-sm text-text-secondary">Automated adapters syncing control states directly to compliance platforms, paired with SIEM bridges for enterprise logging and observability stacks.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <Cpu className="text-accent-purple w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Distributed Scale & Enterprise SSO</h4>
                    <p className="text-sm text-text-secondary">Centralized enterprise SSO & SCIM for group-to-role provisioning, running on elastic Kubernetes & Ray distributed computing clusters with fallback harvesting.</p>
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
      <GatedPaperModal
        isOpen={!!gatedPaper}
        onClose={() => setGatedPaper(null)}
        paper={gatedPaper}
      />
    </div>
  );
}
