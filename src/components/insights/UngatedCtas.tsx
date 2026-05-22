import { motion } from 'framer-motion';
import { Download, ArrowRight, Lock } from 'lucide-react';
import { GithubIcon as Github } from '../../lib/BrandIcons';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Inline Strip - A compact, high-impact bar for lead generation
 */
export const InlineStrip = ({
  eyebrow = "New Case Study",
  title = "The Reliability Gap: How AgentV closes it",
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
      className="relative flex flex-wrap items-center justify-between gap-8 glass-card border-l-4 border-l-accent-neon"
    >
      <div className="flex-1 min-w-[280px]">
        <div className="font-mono text-[10px] uppercase tracking-widest text-accent-neon mb-2">
          {eyebrow}
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-text-secondary max-w-2xl">{sub}</p>
      </div>

      <div className="flex items-center gap-6 shrink-0">
        <motion.a
          href={primaryHref}
          onClick={onAction}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn btn-primary"
        >
          <Download className="w-4 h-4" />
          {primaryLabel}
        </motion.a>
        <button
          onClick={onPreview}
          className="text-sm font-bold text-text-muted hover:text-white transition-colors flex items-center gap-2"
        >
          {ghostLabel} <ArrowRight className="w-4 h-4" />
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
  const isInternal = href.startsWith('/') && !href.startsWith('/documents/') && !href.includes('.');

  const CardContent = () => (
    <div className="relative z-10 flex flex-col h-full">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent-neon mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-accent-neon shrink-0 animate-pulse" />
        {type}
      </div>

      <h3 className="text-lg font-bold text-white mb-3 leading-tight group-hover:text-accent-neon transition-colors">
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
        <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-accent-neon transition-colors" />
      </div>
    </div>
  );

  const classes = "group relative flex flex-col h-full glass-card";

  if (isInternal) {
    const MotionLink = motion(Link);
    return (
      <MotionLink
        to={href}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        viewport={{ once: true }}
        className={classes}
      >
        <CardContent />
      </MotionLink>
    );
  }

  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true }}
      className={classes}
    >
      <CardContent />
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
  <div className="glass-card flex flex-col md:flex-row items-center justify-between gap-8">
    <div className="flex items-center gap-6">
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl shrink-0">
        🔬
      </div>
      <div>
        <h4 className="font-bold text-xl text-white tracking-tight">Try AgentV on your codebase in 60 seconds</h4>
        <p className="text-text-secondary text-sm mt-1">
          Run <code className="bg-white/10 text-accent-neon px-2 py-0.5 rounded border border-white/10">agentv quickstart</code> and get a full evaluation report with trajectory maps.
        </p>
      </div>
    </div>
    <div className="flex items-center gap-6 shrink-0">
      <motion.a
        href="https://github.com/najeed/ai-agent-eval-harness"
        target="_blank"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn btn-primary"
      >
        <Github className="w-4 h-4" />
        Star on GitHub
      </motion.a>
      <Link to="/docs" className="text-sm font-bold text-text-muted hover:text-white transition-colors">
        Docs →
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
