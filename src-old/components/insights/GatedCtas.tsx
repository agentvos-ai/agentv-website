import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Lock, X, Terminal } from 'lucide-react';

const ProcessingState = () => (
  <div className="flex flex-col items-center justify-center py-12 space-y-6">
    <div className="relative w-16 h-16">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 border-2 border-accent-cyan/20 border-t-accent-cyan rounded-full"
      />
      <Terminal className="absolute inset-0 m-auto w-6 h-6 text-accent-cyan opacity-50" />
    </div>
    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-cyan animate-pulse">
      Calibrating access...
    </div>
  </div>
);

const SuccessState = ({ 
  title = "Access granted", 
  sub = "Resource sent to your primary workspace.",
  downloadHref,
  downloadLabel = "Click here to download PDF"
}: { 
  title?: string; 
  sub?: string; 
  downloadHref?: string;
  downloadLabel?: string;
}) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9, y: 10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    className="flex flex-col items-center justify-center text-center py-10"
  >
    <div className="w-16 h-16 rounded-full bg-accent-green-bright/10 border border-accent-green-bright/20 flex items-center justify-center text-accent-green-bright mb-6 shadow-[0_0_30px_rgba(0,232,122,0.2)]">
      <Check className="w-8 h-8" />
    </div>
    <div className="font-display font-black text-2xl text-white italic uppercase tracking-tight mb-2">{title}</div>
    <div className="text-sm text-text-muted max-w-[240px] leading-relaxed">{sub}</div>
    {downloadHref && (
      <motion.a 
        href={downloadHref}
        download
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-mono uppercase tracking-[0.2em] text-accent-green hover:text-white hover:bg-white/10 transition-colors"
      >
        {downloadLabel}
      </motion.a>
    )}
    {!downloadHref && (
      <motion.button 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted hover:text-white transition-colors"
      >
        Click here if download doesn't start
      </motion.button>
    )}
  </motion.div>
);

/**
 * 06 - Split card - Terminal-style lead capture
 */
export const SplitCard = ({
  kicker = "Exclusive Report",
  title = "The Invisible Failures Your Agents Are Making Right Now",
  sub = "Five failure classes that evade sandbox testing: with real traces, root causes, and eval patterns that catch them before production.",
  perks = [
    "Real run.jsonl traces from production incidents",
    "AES scenario templates for each failure class",
    "Luna-Judge calibration benchmarks",
    "CI/CD gate configuration snippets"
  ],
  downloadHref
}: { kicker?: string, title?: string, sub?: string, perks?: string[], downloadHref?: string }) => {
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('processing');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <div className="grid lg:grid-cols-2 glass-card !p-0 overflow-hidden shadow-2xl">
      <div className="relative p-8 lg:p-12 bg-slate-900/40 border-r border-white/5">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-amber/10 border border-accent-amber/20 text-accent-amber font-mono text-[9px] uppercase tracking-widest mb-6">
            <Lock className="w-3 h-3" />
            {kicker}
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
            {title}
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed mb-8 max-w-md">
            {sub}
          </p>
          <div className="space-y-3">
            {perks.map((perk, i) => (
              <div key={i} className="flex items-center gap-3 text-xs text-text-muted">
                <Check className="w-3.5 h-3.5 text-accent-green" />
                {perk}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent-indigo/10 blur-[100px] pointer-events-none rounded-full" />
      </div>
      
      <div className="p-8 lg:p-12 bg-slate-900/60 relative overflow-hidden flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {status === 'idle' ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent-cyan mb-8">
                Get instant access
              </div>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all" type="text" placeholder="First Name" required />
                  <input className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all" type="text" placeholder="Last Name" />
                </div>
                <input className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all" type="email" placeholder="Work Email" required />
                <input className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all" type="text" placeholder="Company" />
                <select className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all appearance-none cursor-pointer">
                  <option value="" disabled selected>Team size</option>
                  <option>1–10</option><option>11–50</option><option>51–200</option><option>200+</option>
                </select>
                <button type="submit" className="btn btn-primary w-full py-4 text-sm mt-4">
                  Download Report - Free
                </button>
              </form>
              <p className="text-[10px] text-text-muted text-center mt-4">By submitting you agree to our Privacy Policy. Unsubscribe any time.</p>
            </motion.div>
          ) : status === 'processing' ? (
            <ProcessingState />
          ) : (
            <SuccessState downloadHref={downloadHref} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/**
 * 07 - Sidebar CTA - Strategic Lead-Gen Narrow
 */
export const SidebarCTA = ({
  tag = "Premium Guide",
  title = "Luna-Judge Calibration Playbook",
  sub = "Rubric authoring, human-eval alignment, and domain-specific tuning for Finance, Healthcare, and Legal.",
  perks = [
    "Rubric templates for 6 industries",
    "Calibration scripts (Pearson + MAE)",
    "Edge-case failure gallery"
  ],
  downloadHref
}: { 
  tag?: string, 
  title?: string, 
  sub?: string, 
  perks?: string[], 
  downloadHref?: string 
}) => {
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  return (
    <div className="relative p-8 glass-card overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-amber via-accent-cyan to-accent-indigo animate-gradient-x" />
      
      <AnimatePresence mode="wait">
        {status === 'idle' ? (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="font-mono text-[9px] uppercase tracking-widest text-accent-amber mb-3 flex items-center gap-2">
              <Lock className="w-3 h-3" />
              {tag}
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              {title}
            </h4>
            <p className="text-xs text-text-muted leading-relaxed mb-6">
              {sub}
            </p>
            <div className="space-y-2 mb-8">
              {perks.map((perk, i) => (
                <div key={i} className="flex items-center gap-2 text-[10px] text-text-secondary">
                  <div className="w-1 h-1 rounded-full bg-accent-green shrink-0" />
                  {perk}
                </div>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setStatus('processing'); setTimeout(() => setStatus('success'), 1500); }} className="space-y-2">
              <input className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-xs text-white focus:border-accent-amber outline-none transition-all placeholder:text-text-muted/50" type="email" placeholder="Work email" required />
              <button type="submit" className="w-full py-3 bg-accent-amber text-bg-dark font-bold text-xs uppercase rounded-xl hover:bg-[#ffc94d] transition-colors">
                Get the playbook
              </button>
            </form>
          </motion.div>
        ) : status === 'processing' ? (
          <div key="processing" className="py-20 flex justify-center"><ProcessingState /></div>
        ) : (
          <SuccessState 
            key="success"
            title="Access granted" 
            sub="The playbook is ready for your evaluation." 
            downloadHref={downloadHref}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export const ModalTrigger = ({ 
  label = "AES templates, CI workflow YAML, and scenario packs for 5 industries. Everything from the open repo in one download.",
  buttonLabel = "Get the pack",
  onOpen,
  onPreview}: { label?: string; buttonLabel?: string; onOpen?: () => void; onPreview?: () => void }) => (
  <div className="flex flex-wrap items-center justify-between gap-8 p-8 md:p-12 glass-card bg-slate-900/40">
    <div className="flex-1 min-w-[280px]">
      <div className="text-sm text-text-secondary leading-relaxed">
        <strong className="text-white mr-2">Open Core Starter Pack</strong> 
        {label}
      </div>
    </div>
    <div className="flex items-center gap-4 shrink-0">
      <motion.button 
        onClick={onOpen}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn btn-primary btn-sm py-2.5"
      >
        <Lock className="w-4 h-4" />
        {buttonLabel}
      </motion.button>
      <button 
        onClick={onPreview}
        className="text-xs font-bold text-text-muted hover:text-white transition-all"
      >
        Preview →
      </button>
    </div>
  </div>
);

export const GatedModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const stats = [
    { val: "45+", label: "AES Templates" },
    { val: "5", label: "Industry Packs" },
    { val: "1-click", label: "CI Integration" },
    { val: "free", label: "No credit card" },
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
            className="relative w-full max-w-[550px] glass-card !p-0 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border-white/10"
          >
            {/* Header Glow */}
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
                    <div className="font-mono text-[10px] uppercase tracking-widest text-accent-amber mb-4 flex items-center gap-2">
                      <Lock className="w-3 h-3" />
                      Open Core Pack
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Open Core <span className="text-accent-green">Starter Pack</span>
                    </h3>
                    <p className="text-sm text-text-secondary mb-8 leading-relaxed">Everything a platform team needs to ship eval-gated CI pipelines: scenario templates, Luna-Judge rubrics, and GitHub Actions integration for 5 industries.</p>
                    
                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {stats.map((stat, i) => (
                        <div key={i} className="p-4 rounded-xl bg-bg-dark border border-white/5">
                          <div className="font-mono text-xl font-bold text-white leading-none">
                            {stat.val === '1-click' ? '1-' : stat.val === 'free' ? '' : stat.val.includes('+') ? stat.val.split('+')[0] : stat.val}
                            {stat.val.includes('+') && <span className="text-accent-green">+</span>}
                            {stat.val === '1-click' && <span className="text-accent-green">click</span>}
                            {stat.val === 'free' && <span className="text-accent-green text-sm uppercase">free</span>}
                          </div>
                          <div className="font-mono text-[9px] uppercase tracking-widest text-text-muted mt-1">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={(e) => { e.preventDefault(); setStatus('processing'); setTimeout(() => setStatus('success'), 2000); }} className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <input className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50" type="text" placeholder="First Name" required />
                        <input className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50" type="text" placeholder="Last Name" />
                      </div>
                      <input className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50" type="email" placeholder="Work Email" required />
                      <input className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50" type="text" placeholder="Company name" />
                      <button type="submit" className="btn btn-primary w-full py-4 text-sm mt-2">
                        Download the Pack - Free
                      </button>
                    </form>
                    <p className="text-[9px] text-text-muted text-center mt-4">We only send resources you request: no cold outreach.</p>
                  </motion.div>
                ) : status === 'processing' ? (
                  <div className="py-24"><ProcessingState /></div>
                ) : (
                  <SuccessState 
                    title="Access granted" 
                    sub="The Open Core Starter Pack is ready for installation." 
                    downloadHref="/documents/open-core-starter-pack.zip"
                    downloadLabel="Click here to download ZIP"
                  />
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const InlineEmailCard = ({
  title = "2026 Enterprise Agent Reliability Report",
  sub = "The definitive benchmark on production failure modes at scale."
}) => {
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  return (
    <div className="p-8 md:p-16 glass-card shadow-3xl relative overflow-hidden group">
      <div className="absolute top-0 left-0 right-0 h-1 bg-accent-amber transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
      
      <AnimatePresence mode="wait">
        {status === 'idle' ? (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-12"
          >
            <div className="max-w-2xl">
              <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent-amber mb-4">Strategic Research</div>
              <h3 className="guru-title text-2xl md:text-3xl mb-4">{title}</h3>
              <p className="text-text-secondary text-base leading-relaxed opacity-80">{sub}</p>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); setStatus('processing'); setTimeout(() => setStatus('success'), 1200); }} className="flex flex-col sm:flex-row gap-4 shrink-0 min-w-[320px]">
              <input 
                className="bg-bg-dark/50 border border-white/10 rounded-2xl p-5 text-sm text-white focus:border-accent-amber outline-none transition-all min-w-[280px] backdrop-blur-sm" 
                type="email" 
                placeholder="ENTER WORK EMAIL" 
                required 
              />
              <button type="submit" className="px-10 py-5 bg-accent-amber hover:bg-white text-bg-dark font-display font-black uppercase italic tracking-tighter text-sm transition-all active:scale-95 rounded-2xl shadow-lg">
                Get Report
              </button>
            </form>
          </motion.div>
        ) : status === 'processing' ? (
          <ProcessingState />
        ) : (
          <SuccessState title="Report Reserved" sub="Full dataset will be sent to your inbox upon release." />
        )}
      </AnimatePresence>
    </div>
  );
};
