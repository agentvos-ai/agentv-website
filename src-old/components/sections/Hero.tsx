import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Activity } from 'lucide-react';
import DeterministicLoom from '../ui/DeterministicLoom';

interface HeroProps {
  headline?: string;
  onCtaClick?: (ctaName: string) => void;
}

const Hero = ({ onCtaClick }: HeroProps) => {

  return (
    <section className="relative pt-36 pb-16 lg:pb-24 overflow-hidden bg-bg-dark">
      <DeterministicLoom />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 items-center gap-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-[10px] font-black uppercase tracking-[0.3em] mb-12 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
              <Activity className="w-4 h-4" /> AgentV Enterprise Platform
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-10 leading-[0.85] tracking-tighter uppercase italic pr-8 overflow-visible">
              <span className="premium-gradient-text">Agent</span> <br />
              <span className="text-white">Verification</span> <br />
              <span className="text-accent-blue">OS</span>
            </h1>

            <div className="mb-14 max-w-xl">
              <p className="text-xl md:text-2xl text-text-secondary font-medium leading-relaxed mb-6">
                Accelerate AI agent safety approvals. Automate compliance evidence and secure agentic productivity.
              </p>
              <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-text-muted leading-relaxed border-l-2 border-accent-blue/40 pl-4">
                The behavioral verification platform built for CIOs, CISOs, CTOs, Chief AI Officers, and risk/compliance leaders.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 mb-16">
              <Link
                to="/book-demo"
                onClick={() => onCtaClick?.('Request Platform Demo')}
                className="btn btn-primary px-12 py-6 text-base inline-flex items-center justify-center"
              >
                Request Platform Demo <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
              <button
                onClick={() => {
                  onCtaClick?.('Launch Console');
                  const el = document.getElementById('terminal');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-secondary px-12 py-6 text-base"
              >
                Developer Sandbox
              </button>
            </div>

            <div className="grid grid-cols-3 gap-10 border-t border-white/5 pt-12">
              {[
                { label: 'Safety stress testing', val: 'NIST AI RMF' },
                { label: 'Compliance Gate', val: 'Automated GRC' },
                { label: 'Observability Hub', val: 'Integrated SIEM' }
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-xl font-black mb-1">{stat.val}</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-text-muted italic">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Forensic Monitor Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
            className="hidden lg:block relative perspective-1000"
          >
            <div className="glass-card !p-1 aspect-video w-full max-w-2xl mx-auto overflow-hidden relative group shadow-[0_50px_100px_rgba(0,0,0,0.8)]">
              <div className="absolute inset-0 bg-accent-blue/5 group-hover:bg-accent-blue/10 transition-colors pointer-events-none"></div>

              <div className="w-full h-full bg-black/60 backdrop-blur-xl rounded-lg p-8 flex flex-col gap-6 font-mono">
                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/30 border border-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/30 border border-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/30 border border-green-500/50"></div>
                  </div>
                  <div className="text-[10px] text-accent-blue animate-pulse tracking-widest uppercase font-black">
                    Live Forensic Stream
                  </div>
                </div>

                <div className="flex-1 space-y-4 text-xs">
                  <div className="flex gap-4">
                    <span className="text-text-muted">08:42:15</span>
                    <span className="text-accent-blue">[CORE]</span>
                    <span className="text-white">Seeded RNG: 0x8f2d...4e</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-text-muted">08:42:16</span>
                    <span className="text-accent-purple">[EXEC]</span>
                    <span className="text-white">Invoking Tool: "loan_db_shim"</span>
                  </div>
                  <div className="flex gap-4 pl-6 border-l border-accent-purple/40">
                    <span className="text-text-muted">{"=>"}</span>
                    <span className="text-text-secondary italic">Querying forensic ledger...</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-text-muted">08:42:18</span>
                    <span className="text-accent-neon">[DNA]</span>
                    <span className="text-white">State Parity Verified (1.0)</span>
                  </div>
                </div>

                <div className="h-20 grid grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="bg-white/5 rounded-lg border border-white/5 p-3 flex flex-col justify-center">
                      <div className="text-[8px] text-text-muted uppercase tracking-tighter mb-1">Node {i}</div>
                      <div className="text-sm font-black text-accent-neon">{(Math.random() * 100).toFixed(1)}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative Atmosphere */}
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-accent-blue/10 blur-[150px] rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] bg-accent-purple/10 blur-[120px] rounded-full pointer-events-none"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
