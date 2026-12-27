import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Zap, Lock, Award } from 'lucide-react';

interface ResearchRoadmapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResearchRoadmapModal: React.FC<ResearchRoadmapModalProps> = ({ isOpen, onClose }) => {
  const phases = [
    {
      number: "PHASE I",
      status: "Completed",
      date: "Q1 2026",
      title: "The Reliability Gap & Forensic Baselines",
      desc: "Establishing empirical baselines for autonomous agent failures and standardizing multi-turn forensic telemetry.",
      icon: <Check className="w-4 h-4 text-accent-green" />,
      colorClass: "border-accent-green bg-accent-green/5 text-accent-green",
      glowClass: "bg-accent-green/10",
      bullets: [
        { label: "Publication", val: "The Reliability Gap: How AgentV Closes It (empirical analysis of 5,000+ multi-turn execution traces)" },
        { label: "Specification", val: "AES-Forensic-v1.6 Schema for standardizing agentic loop logging and causal chains" },
        { label: "Empirical Study", val: "Static sandbox testing limitations vs. stochastic multi-turn production failures" }
      ]
    },
    {
      number: "PHASE II",
      status: "Completed",
      date: "Q2 2026",
      title: "Verification Core & Methodology Papers",
      desc: "Standardizing the agent evaluation layers and publishing foundational findings on failure classes, tool-calling security boundaries, and chaos engineering.",
      icon: <Check className="w-4 h-4 text-accent-green" />,
      colorClass: "border-accent-green bg-accent-green/5 text-accent-green",
      glowClass: "bg-accent-green/10",
      bullets: [
        { label: "Taxonomy", val: "The Enterprise AI Agent Failure Taxonomy: identifying and cataloging the 11 classes of silent production failures." },
        { label: "Chaos Eng", val: "AgentV Mutator Framework: mechanics of adversarial prompt mutations and taxonomy to stress-test workflows." },
        { label: "MCP Security", val: "Securing Agentic Tool Integration: reference architecture and responsibility boundaries for Model Context Protocol agents." },
        { label: "CTO Primer", val: "AgentV: Verification Infrastructure for Enterprise AI: blueprint for quantum-safe logging, OIDC identities, and distributed execution." }
      ]
    },
    {
      number: "PHASE III",
      status: "Active",
      date: "Q3 2026",
      title: "Adversarial Threat Vectors & Real-Time Evals",
      desc: "Analyzing agent safety margins under real-time adversarial drift and automating mitigation loops.",
      icon: <Zap className="w-4 h-4 text-accent-amber animate-pulse" />,
      colorClass: "border-accent-amber bg-accent-amber/5 text-accent-amber",
      glowClass: "bg-accent-amber/10",
      bullets: [
        { label: "Telemetry", val: "Silent State Divergence: quantifying context drift and compounding errors in long-running agent loops." },
        { label: "Benchmark", val: "Adversarial Persona capture evaluations comparing 50+ models against jailbreaks and prompt injections." },
        { label: "Shielding", val: "Zero-Exposure Signing (ZES) for cryptographically validating agent telemetry chains at runtime." }
      ]
    },
    {
      number: "PHASE IV",
      status: "Planned",
      date: "Q4 2026",
      title: "Model Wars & Cross-Evaluation Leaderboards",
      desc: "An exhaustive scientific benchmarking campaign comparing multi-model performance under production stress.",
      icon: <Lock className="w-4 h-4 text-text-muted" />,
      colorClass: "border-white/10 bg-white/5 text-text-muted",
      glowClass: "bg-white/5",
      bullets: [
        { label: "Report", val: "Model Wars 2026 Benchmark Report: 50,000+ runs across standard industry task suites." },
        { label: "Theory Paper", val: "The Safety Floor Theory: scientific framework validating the 0.50 threshold cap on regulatory audits." },
        { label: "VC Protocol", val: "Cryptographic Verification Certificates verification and signed proof studies." }
      ]
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-dark/85 backdrop-blur-2xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-[850px] h-[85vh] overflow-y-auto glass-card !p-0 shadow-[0_0_120px_rgba(0,0,0,0.6)] border-white/10 scrollbar-hide"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-50 p-8 flex items-center justify-between border-b border-white/5 bg-slate-950/60 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-xl bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center text-accent-indigo">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-black text-white italic tracking-tight uppercase">Research Insights Roadmap</h3>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted mt-0.5">AgentV Core Lab • Temporal Baseline 2026</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-3 rounded-full hover:bg-white/5 text-text-muted hover:text-white transition-all hover:rotate-90 duration-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-8 md:p-12 pb-24 space-y-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-display font-black text-white italic tracking-tighter leading-tight mb-4">
                  Scientific Rigor <span className="premium-gradient-text">Over Demos</span>
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed border-l-2 border-accent-indigo/20 pl-6 italic">
                  Autonomous agents will only achieve industrial adoption when platform teams have empirical, reproducible benchmarks. Our research library maps the mathematical breakthroughs required to calibrate judges and isolate failures.
                </p>
              </div>

              {/* Roadmap Timeline */}
              <div className="relative border-l border-white/5 pl-8 md:pl-12 ml-4 space-y-16 py-4">
                {phases.map((phase, i) => (
                  <div key={i} className="relative group">
                    {/* Glowing timeline node */}
                    <div className={`absolute -left-[50px] md:-left-[66px] top-1.5 w-9 h-9 rounded-xl border flex items-center justify-center bg-bg-dark z-10 transition-transform group-hover:scale-115 duration-300 ${phase.colorClass}`}>
                      {phase.icon}
                    </div>
                    {/* Background glow behind node */}
                    <div className={`absolute -left-[65px] md:-left-[81px] top-[-10px] w-16 h-16 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none ${phase.glowClass}`} />

                    <div className="space-y-4">
                      {/* Meta information row */}
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[9px] uppercase tracking-widest font-black text-accent-indigo">{phase.number}</span>
                        <span className="w-1 h-1 rounded-full bg-white/20" />
                        <span className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded border border-white/5 bg-white/5 ${phase.status === 'Completed' ? 'text-accent-green' : phase.status === 'Active' ? 'text-accent-amber' : 'text-text-muted'
                          }`}>
                          {phase.status}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/20" />
                        <span className="font-mono text-[9px] text-text-muted">{phase.date}</span>
                      </div>

                      {/* Header */}
                      <h4 className="text-xl md:text-2xl font-bold text-white group-hover:text-accent-indigo transition-colors duration-300">
                        {phase.title}
                      </h4>

                      <p className="text-sm text-text-muted leading-relaxed max-w-2xl">
                        {phase.desc}
                      </p>

                      {/* Phase sub-card bullets */}
                      <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 group-hover:border-white/10 transition-all space-y-4 max-w-3xl">
                        {phase.bullets.map((bullet, j) => (
                          <div key={j} className="flex gap-4 items-start text-xs leading-relaxed">
                            <div className="font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded bg-white/5 border border-white/5 text-text-secondary shrink-0 mt-0.5 min-w-[90px] text-center">
                              {bullet.label}
                            </div>
                            <span className="text-text-secondary">{bullet.val}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Modal Footer callout */}
              <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-bg-card to-bg-darker border border-white/5 shadow-2xl relative overflow-hidden text-center max-w-3xl mx-auto">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-indigo/5 blur-3xl rounded-full" />
                <h4 className="text-lg font-bold text-white mb-2">Interested in Collaborative Benchmarking?</h4>
                <p className="text-xs text-text-muted leading-relaxed max-w-md mx-auto mb-6">
                  Our research lab co-develops industry-specific shims and consensus rubrics with partner enterprise teams. Get the starter pack or contact our research office.
                </p>
                <div className="flex justify-center gap-4">
                  <a href="/documents/open-core-starter-pack.zip" className="btn btn-primary btn-sm py-2.5 px-6 font-mono text-[9px] uppercase tracking-widest">
                    Get Starter Pack
                  </a>
                  <button onClick={onClose} className="px-6 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl font-mono text-[9px] uppercase tracking-widest transition-colors">
                    Close Roadmap
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
