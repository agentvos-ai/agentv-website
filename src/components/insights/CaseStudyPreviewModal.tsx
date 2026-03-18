import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, AlertTriangle, TrendingUp, ShieldAlert, BarChart3, Clock } from 'lucide-react';

interface CaseStudyPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CaseStudyPreviewModal: React.FC<CaseStudyPreviewModalProps> = ({ isOpen, onClose }) => {
  const stats = [
    { label: "Barrier to deployment", val: "73%", desc: "of enterprises cite 'reliability uncertainty' as primary blocker", icon: <ShieldAlert className="w-5 h-5 text-accent-cyan" /> },
    { label: "Pilot failure rate", val: "41%", desc: "fail production sign-off despite passing initial demo review", icon: <AlertTriangle className="w-5 h-5 text-accent-amber" /> },
    { label: "Market at stake", val: "$2.5T", desc: "estimated size of autonomous AI economy by 2028 gated on reliability", icon: <TrendingUp className="w-5 h-5 text-accent-green" /> },
    { label: "Cost multiplier", val: "8×", desc: "ratio of fixing a production failure vs catching it in evaluation", icon: <Clock className="w-5 h-5 text-accent-red" /> },
  ];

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
            className="relative w-full max-w-[900px] h-[90vh] overflow-y-auto glass-card !p-0 shadow-[0_0_100px_rgba(0,0,0,0.5)] border-white/10 scrollbar-hide"
          >
            <div className="sticky top-0 z-50 p-6 flex items-center justify-between border-b border-white/5 bg-slate-900/40 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent-cyan border border-accent-cyan/20 bg-accent-cyan/5 px-2 py-0.5 rounded">Chapter 01</span>
                <h3 className="text-xl font-bold text-white italic tracking-tight">The Reliability Gap</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>

            <div className="p-8 md:p-12 space-y-12 pb-24">
              {/* Hero */}
              <div>
                <h2 className="text-4xl md:text-5xl font-display font-black text-white italic tracking-tighter leading-tight mb-6">
                  The <span className="premium-gradient-text">$2.5 Trillion</span> Confidence Problem
                </h2>
                <p className="text-lg text-text-secondary leading-relaxed max-w-2xl border-l-2 border-accent-cyan/20 pl-6 italic">
                  AI agents are moving at terminal velocity from demos to pilots. Enterprise adoption is hitting a ceiling that has nothing to do with capability.
                </p>
              </div>

              {/* Big Nums */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group">
                    <div className="mb-4">{stat.icon}</div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-text-muted mb-1">{stat.label}</div>
                    <div className="text-3xl font-display font-bold text-white italic mb-2">{stat.val}</div>
                    <p className="text-xs text-text-secondary leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                      {stat.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Content */}
              <div className="prose prose-invert prose-p:text-text-secondary prose-p:leading-relaxed prose-p:text-base max-w-none space-y-6">
                <p>
                  The question enterprises are asking is no longer <strong className="text-accent-cyan italic">"can this agent complete our demo?"</strong> It is <strong className="text-accent-cyan italic">"will this agent behave correctly across 10,000 tasks per day, under adversarial pressure, across edge cases we haven't anticipated?"</strong>
                </p>
                <p>
                  Current tooling is built to answer only the first question. Standard sandbox testing misses multi-turn conversation drift, emotional pressure triggers, and cumulative policy violations that only surface at scale.
                </p>
              </div>

              {/* Comparison */}
              <div className="grid md:grid-cols-2 gap-8 pt-8">
                <div className="p-8 rounded-3xl bg-red-500/5 border border-red-500/10">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-accent-red mb-6 border-b border-red-500/10 pb-4 flex items-center gap-2">
                    <BarChart3 className="w-3.5 h-3.5" /> What Sandboxes Test
                  </div>
                  <ul className="space-y-4">
                    {[
                      "Isolated single turns in clean, predictable state",
                      "Deterministic tool outputs with no failure modes",
                      "Neutral user prompts — no adversarial pressure",
                      "Output text similarity to static reference answers",
                      "Single-attempt pass/fail with no consistency measure"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 text-sm text-text-muted italic">
                        <X className="w-4 h-4 text-accent-red shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-8 rounded-3xl bg-green-500/5 border border-green-500/10">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-accent-green mb-6 border-b border-green-500/10 pb-4 flex items-center gap-2">
                    <BarChart3 className="w-3.5 h-3.5" /> What Production Demands
                  </div>
                  <ul className="space-y-4">
                    {[
                      "Full trajectory evaluation across 20+ turn conversations",
                      "Stateful sandboxes with realistic conditional tool responses",
                      "Adversarial personas: angry, urgent, manipulative users",
                      "Semantic compliance scoring — not just n-gram overlap",
                      "pass@k stability scoring across stochastic sampling"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 text-sm text-white italic">
                        <Check className="w-4 h-4 text-accent-green shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-12 border-t border-white/5 flex items-center justify-between">
                <p className="text-sm text-text-muted italic">Ready for the full 8-chapter deep dive?</p>
                <a 
                  href="/public/documents/reliability-gap-case-study.pdf" 
                  className="btn btn-primary btn-sm py-2.5"
                >
                  Download Full PDF (8MB)
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
