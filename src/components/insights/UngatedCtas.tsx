import { motion } from 'framer-motion';
import { Download, ArrowRight, Github, Lock } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Inline Strip - A compact, high-impact bar for lead generation
 */
export const InlineStrip = ({
  eyebrow = "New Case Study",
  title = "The Reliability Gap: How AgentEval closes it",
  sub = "8-page deep dive on production failure modes across 5,000+ scenarios",
  primaryLabel = "Download PDF",
  primaryHref = "#",
  ghostLabel = "Preview",
  onAction,
  onPreview
}: { 
  eyebrow?: string, 
  title?: string, 
  sub?: string, 
  primaryLabel?: string, 
  primaryHref?: string, 
  ghostLabel?: string, 
  onAction?: () => void,
  onPreview?: () => void
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative flex flex-wrap items-center justify-between gap-8 p-8 md:p-12 glass-card border-l-4 border-l-accent-green bg-slate-900/40"
    >
      <div className="flex-1 min-w-[280px]">
        <div className="font-mono text-[10px] uppercase tracking-widest text-accent-green mb-2">
          {eyebrow}
        </div>
        <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
        <p className="text-sm text-text-muted max-w-2xl">{sub}</p>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <motion.a 
          href={primaryHref}
          onClick={onAction}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn btn-primary btn-sm py-2.5"
        >
          <Download className="w-4 h-4" />
          {primaryLabel}
        </motion.a>
        <button 
          onClick={onPreview}
          className="text-xs font-bold text-text-muted hover:text-white transition-colors"
        >
          {ghostLabel} →
        </button>
      </div>
    </motion.div>
  );
};

/**
 * Resource Card - High-impact grid item for documents and reports
 */
export const ResourceCard = ({
  type = "Research",
  title = "Asset Title",
  body = "Description goes here.",
  readTime = "10 min",
  format = "PDF",
  href = "#"
}: { type?: string, title?: string, body?: string, readTime?: string, format?: string, href?: string }) => {
  return (
    <motion.a 
      href={href}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true }}
      className="group relative flex flex-col h-full p-8 md:p-10 glass-card bg-slate-900/40"
    >
      <div className="relative z-10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent-cyan mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green shrink-0" />
          {type}
        </div>
        
        <h3 className="text-lg font-bold text-white mb-3 leading-tight group-hover:text-accent-cyan transition-colors">
          {title}
        </h3>
        
        <p className="text-sm text-text-secondary leading-relaxed mb-8">
          {body}
        </p>
        
        <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4 font-mono text-[10px] text-text-muted">
            <span>⏱ {readTime}</span>
            <span>📄 {format}</span>
          </div>
          <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-accent-cyan transition-colors" />
        </div>
      </div>
    </motion.a>
  );
};

/**
 * Resource Grid - Wrapper for Resource Cards
 */
export const ResourceGrid = ({ children }: { children: React.ReactNode }) => (
  <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
    {children}
  </div>
);

/**
 * Ambient GitHub Strip - Mission-driven low-friction conversion
 */
export const AmbientPrompt = () => (
  <div className="p-8 md:p-12 glass-card shadow-2xl bg-slate-900/40 flex flex-col md:flex-row items-center justify-between gap-8">
    <div className="flex items-center gap-6">
      <div className="w-16 h-16 rounded-2xl bg-accent-green/10 border border-accent-green/20 flex items-center justify-center text-3xl shrink-0">
        🔬
      </div>
      <div>
        <h4 className="font-bold text-xl text-white tracking-tight">Try AgentEval on your codebase in 60 seconds</h4>
        <p className="text-text-muted text-sm mt-1">
          Run <code className="bg-accent-cyan/10 text-accent-cyan px-2 py-0.5 rounded border border-accent-cyan/20">eval-harness quickstart</code> and get a full evaluation report with trajectory maps.
        </p>
      </div>
    </div>
    <div className="flex items-center gap-4 shrink-0">
      <motion.a 
        href="https://github.com/najeed/ai-agent-eval-harness"
        target="_blank"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn btn-primary btn-sm py-2.5"
      >
        <Github className="w-4 h-4" />
        Star on GitHub
      </motion.a>
      <Link to="/docs" className="text-xs font-bold text-text-muted hover:text-white transition-colors">
        Quickstart docs →
      </Link>
    </div>
  </div>
);

/**
 * Future Phase Card - Teaser for upcoming items
 */
export const FuturePhaseCard = ({
  icon = "📊",
  eyebrow = "Coming Q3 2026",
  title = "Coming Soon",
  sub = "This resource is currently under development.",
  locked = true
}) => (
  <div className="group relative p-8 md:p-10 border border-dashed border-white/20 bg-white/5 rounded-3xl overflow-hidden transition-all hover:bg-white/10">
    <div className="flex flex-wrap items-center gap-8">
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-4xl grayscale opacity-50 shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-[200px]">
        <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent-indigo mb-2 flex items-center gap-2">
          {locked && <Lock className="w-3 h-3 text-text-muted" />}
          {eyebrow}
        </div>
        <h3 className="font-display font-bold text-xl text-white mb-2">
          {title}
        </h3>
        <p className="text-sm text-text-muted leading-relaxed max-w-xl">
          {sub}
        </p>
      </div>
    </div>

    {/* Locked/Blurred stats placeholder */}
    <div className="mt-8 flex gap-4 opacity-30 select-none">
      <div className="h-12 w-24 rounded-xl bg-white/10 blur-[2px]" />
      <div className="h-12 w-32 rounded-xl bg-white/10 blur-[2px]" />
      <div className="h-12 w-20 rounded-xl bg-white/10 blur-[2px]" />
    </div>

    {/* Locked Overlay */}
    {locked && (
      <div className="absolute top-6 right-6">
        <div className="w-8 h-8 rounded-full bg-bg-dark border border-white/10 flex items-center justify-center text-text-muted opacity-50">
          <Lock className="w-4 h-4" />
        </div>
      </div>
    )}
  </div>
);
