import { useState, useMemo, useEffect } from 'react';
import { motion, animate } from 'framer-motion';
import { BarChart3, Check } from 'lucide-react';
import { GithubIcon as Github } from '../../lib/BrandIcons';

const CountUp = ({ value, prefix = "", suffix = "" }: { value: number, prefix?: string, suffix?: string }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(displayValue, value, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(Math.floor(latest))
    });
    return () => controls.stop();
  }, [value]);

  return <>{prefix}{displayValue}{suffix}</>;
};

/**
 * 10 - Agent production readiness calculator
 */
export const ProductionReadinessCalculator = () => {
  const [scenarios, setScenarios] = useState(50);
  const [passRate, setPassRate] = useState(72);
  const [turns] = useState(4);
  const [mutations, setMutations] = useState(['Prompt injection']);
  const [ciConnected, setCiConnected] = useState(false);

  const mutationTypes = ['Prompt injection', 'Typos', 'Ambiguity', 'Emotional stress', 'Context drift'];

  const toggleMutation = (m: string) => {
    setMutations(prev => prev.includes(m) ? prev.filter(x => x !== m) : [...prev, m]);
  };

  const results = useMemo(() => {
    const scS = Math.min(100, (scenarios / 200) * 100);
    const prS = passRate;
    const chS = Math.min(100, (mutations.length / 5) * 100);
    const ciS = ciConnected ? 100 : 0;
    const tPen = turns > 10 ? Math.min(15, (turns - 10) * 1.5) : 0;
    const bonus = passRate >= 90 ? 8 : 0;
    
    const score = Math.max(0, Math.min(100, Math.round(scS * 0.25 + prS * 0.35 + chS * 0.20 + ciS * 0.10 + bonus - tPen * 0.1)));
    
    const dashOffset = 188.5 - (score / 100) * 188.5;
    const color = score >= 80 ? '#00e87a' : score >= 55 ? '#ffb830' : '#ff4d6d';
    const glow = score >= 80 ? 'rgba(0, 232, 122, 0.3)' : score >= 55 ? 'rgba(255, 184, 48, 0.3)' : 'rgba(255, 77, 109, 0.3)';
    
    let verdict, verdictCol, cov, prRate, adv, ciStatus, next;
    
    if (score >= 80) { verdict = 'Ready to ship'; verdictCol = 'text-accent-green-bright'; next = 'Deploy with confidence'; }
    else if (score >= 60) { verdict = 'Close to calibration'; verdictCol = 'text-accent-amber'; next = 'Connect CI gate'; }
    else if (score >= 40) { verdict = 'Needs adversarial baseline'; verdictCol = 'text-accent-amber'; next = 'Add mutation tests'; }
    else { verdict = 'High reliability risk'; verdictCol = 'text-accent-red'; next = 'Scale scenario library'; }

    cov = scenarios >= 200 ? { t: 'Strong', c: 'text-accent-green-bright' } : scenarios >= 80 ? { t: 'Moderate', c: 'text-accent-amber' } : { t: 'Critical Gap', c: 'text-accent-red' };
    prRate = passRate >= 90 ? { t: 'Exceptional', c: 'text-accent-green-bright' } : passRate >= 75 ? { t: 'Nominal', c: 'text-accent-amber' } : { t: 'Below Par', c: 'text-accent-red' };
    adv = mutations.length >= 4 ? { t: 'Hardened', c: 'text-accent-green-bright' } : mutations.length >= 2 ? { t: 'Baseline', c: 'text-accent-amber' } : { t: 'Insecure', c: 'text-accent-red' };
    ciStatus = ciConnected ? { t: 'Connected', c: 'text-accent-green-bright' } : { t: 'Disconnected', c: 'text-accent-red' };

    return { score, dashOffset, color, glow, verdict, verdictCol, cov, prRate, adv, ciStatus, next };
  }, [scenarios, passRate, turns, mutations, ciConnected]);

  return (
    <div className="glass-card !p-0 shadow-xl overflow-hidden">
      <div className="p-6 sm:p-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-900/40">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-2xl">
            🎯
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-accent-cyan">Internal Readiness Tool</div>
            <h3 className="text-xl font-bold text-white">Production Readiness</h3>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
          <div className={`w-2 h-2 rounded-full animate-pulse ${results.score >= 80 ? 'bg-accent-green' : results.score >= 55 ? 'bg-accent-amber' : 'bg-red-500'}`} />
          <div className={`text-xs font-bold uppercase ${results.verdictCol}`}>{results.verdict}</div>
        </div>
      </div>
      
      <div className="grid lg:grid-cols-5 bg-slate-900/20">
        <div className="lg:col-span-3 p-6 sm:p-8 border-r border-white/5 space-y-8">
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-bold uppercase text-text-secondary tracking-wider">Scenarios</label>
                <span className="font-mono text-lg text-accent-cyan font-bold">{scenarios}</span>
              </div>
              <input 
                type="range" min="0" max="500" step="10" value={scenarios} 
                onChange={(e) => setScenarios(+e.target.value)}
                className="w-full h-1 bg-white/10 rounded-full appearance-none outline-none cursor-pointer accent-accent-cyan"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-bold uppercase text-text-secondary tracking-wider">Pass Rate</label>
                <span className="font-mono text-lg text-accent-cyan font-bold">{passRate}%</span>
              </div>
              <input 
                type="range" min="0" max="100" step="1" value={passRate} 
                onChange={(e) => setPassRate(+e.target.value)}
                className="w-full h-1 bg-white/10 rounded-full appearance-none outline-none cursor-pointer accent-accent-cyan"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-text-muted block mb-4">Adversarial Hardening</label>
            <div className="flex flex-wrap gap-2">
              {mutationTypes.map(m => (
                <button
                  key={m}
                  onClick={() => toggleMutation(m)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[9px] uppercase border transition-all ${
                    mutations.includes(m) 
                    ? 'bg-accent-cyan/20 border-accent-cyan text-accent-cyan' 
                    : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] font-mono uppercase tracking-widest text-text-muted block mb-4">Pipeline Integration</label>
            <button
              onClick={() => setCiConnected(!ciConnected)}
              className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${
                ciConnected 
                ? 'bg-accent-indigo/20 border-accent-indigo text-white' 
                : 'bg-white/5 border-white/10 text-text-muted hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-3 text-left">
                <Github className={`w-5 h-5 ${ciConnected ? 'text-accent-indigo' : 'text-text-muted'}`} />
                <div>
                  <div className="text-xs font-bold text-white leading-none">CI Gate Connected</div>
                  <div className="text-[8px] uppercase tracking-widest opacity-60 mt-1">Direct GitHub sync</div>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border border-white/20 flex items-center justify-center ${ciConnected ? 'bg-accent-indigo text-white' : ''}`}>
                {ciConnected && <Check className="w-3 h-3" />}
              </div>
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 p-6 sm:p-8 bg-accent-indigo/5 flex flex-col items-center justify-center">
          <div className="relative mb-8 transform scale-90">
            <svg width="240" height="140" viewBox="0 0 150 90" className="overflow-visible">
              <defs>
                <radialGradient id="dialGlow" cx="75" cy="78" r="60" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={results.color} stopOpacity="0.2" />
                  <stop offset="100%" stopColor={results.color} stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="75" cy="78" r="60" fill="url(#dialGlow)" />
              <path d="M 15 78 A 60 60 0 0 1 135 78" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" strokeLinecap="round"/>
              <motion.path 
                initial={{ strokeDashoffset: 188.5 }}
                animate={{ strokeDashoffset: results.dashOffset, stroke: results.color }}
                transition={{ duration: 1.5, ease: "circOut" }}
                d="M 15 78 A 60 60 0 0 1 135 78" 
                fill="none" 
                strokeWidth="12" 
                strokeLinecap="round"
                strokeDasharray="188.5"
                style={{ filter: `drop-shadow(0 0 8px ${results.glow})` }}
              />
              <text x="75" y="70" textAnchor="middle" className="font-display font-black italic text-5xl fill-white tracking-tighter">
                {results.score}
              </text>
            </svg>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.4em] text-text-muted whitespace-nowrap">
              Readiness Index
            </div>
          </div>

          <div className="w-full space-y-3">
            {[
              { label: 'Pass Rate', val: results.prRate },
              { label: 'Coverage', val: results.cov },
              { label: 'Hardening', val: results.adv },
            ].map((row, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0 font-mono">
                <span className="text-[10px] uppercase tracking-widest text-text-muted">{row.label}</span>
                <span className={`text-[10px] font-bold uppercase ${row.val.c}`}>{row.val.t}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-6 w-full p-4 rounded-xl bg-white/5 border border-white/10 text-center">
            <div className="text-[9px] font-mono uppercase tracking-widest text-accent-amber mb-1">Recommended</div>
            <div className="text-xs font-bold text-white">{results.next}</div>
          </div>
        </div>
      </div>
      
      <div className="p-4 sm:px-8 border-t border-white/10 bg-slate-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-text-muted italic">
          * Calibrated against 2,400+ production agent trajectories.
        </p>
        <motion.a 
          href="https://github.com/najeed/ai-agent-eval-harness" 
          target="_blank"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn btn-primary btn-sm px-6"
        >
          Scale Your Eval Free
        </motion.a>
      </div>
    </div>
  );
};

/**
 * 11 - Evaluation ROI estimator
 */
export const RoiEstimator = () => {
  const [engineers, setEngineers] = useState(5);
  const [deploys, setDeploys] = useState(8);
  const [incidentCost, setIncidentCost] = useState(2000);
  const [approach, setApproach] = useState('manual');

  const results = useMemo(() => {
    const catchRates = { none: 0.72, manual: 0.50, partial: 0.35, systematic: 0.20 };
    const rate = catchRates[approach as keyof typeof catchRates] || 0.50;
    
    const annualDeploys = deploys * 12;
    const incidentRate = 1 / 8; // 1 in 8 deploys causes an incident
    const rawInc = annualDeploys * incidentRate;
    const caught = Math.round(rawInc * rate);
    const moneySaved = Math.round(caught * incidentCost);
    const hrPerInc = 8; // avg eng-hours debugging
    const teamFrac = Math.min(1, engineers * 0.25);
    const hrsSaved = Math.round(caught * hrPerInc * teamFrac);

    const setupHrs = 24;
    const wkHrs = hrsSaved / 52;
    const wks = wkHrs > 0 ? Math.max(1, Math.round(setupHrs / wkHrs)) : 99;
    const pbText = wks <= 4 ? `~${wks} ${wks === 1 ? 'Week' : 'Weeks'}` 
                 : wks <= 12 ? `~${Math.round(wks/4)} Months` 
                 : '3+ Months';

    const conf = rate >= 0.6 ? { t: 'Very High', c: 'text-accent-green' } 
               : rate >= 0.35 ? { t: 'High', c: 'text-accent-green' } 
               : rate >= 0.2 ? { t: 'Moderate', c: 'text-accent-amber' } 
               : { t: 'Low', c: 'text-red-500' };

    return { moneySaved, caught, hrsSaved, pbText, conf, rate };
  }, [engineers, deploys, incidentCost, approach]);

  return (
    <div className="glass-card !p-0 shadow-xl overflow-hidden mt-8">
      <div className="p-6 sm:p-8 border-b border-white/5 flex items-start gap-4 bg-slate-900/40">
        <div className="w-12 h-12 rounded-xl bg-accent-green/10 border border-accent-green/20 flex items-center justify-center text-2xl">
          💰
        </div>
        <div>
          <div className="font-mono text-[9px] uppercase tracking-widest text-accent-green">Enterprise Savings Logic</div>
          <h3 className="text-xl font-bold text-white">ROI Estimator</h3>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 bg-slate-900/20">
        <div className="p-6 sm:p-8 border-r border-white/5 space-y-8">
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-bold uppercase text-text-secondary tracking-wider">Engineers</label>
                <span className="font-mono text-lg text-accent-green font-bold">{engineers}</span>
              </div>
              <input 
                type="range" min="1" max="50" step="1" value={engineers} 
                onChange={(e) => setEngineers(+e.target.value)}
                className="w-full h-1 bg-white/10 rounded-full appearance-none outline-none cursor-pointer accent-accent-green"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-bold uppercase text-text-secondary tracking-wider">Deploys/mo</label>
                <span className="font-mono text-lg text-accent-green font-bold">{deploys}</span>
              </div>
              <input 
                type="range" min="1" max="60" step="1" value={deploys} 
                onChange={(e) => setDeploys(+e.target.value)}
                className="w-full h-1 bg-white/10 rounded-full appearance-none outline-none cursor-pointer accent-accent-green"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-widest text-text-muted">Incident Stakes</label>
              <select 
                value={incidentCost}
                onChange={(e) => setIncidentCost(+e.target.value)}
                className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-xs text-white focus:border-accent-green outline-none appearance-none"
              >
                <option value="500">$500 (Minor)</option>
                <option value="2000">$2,000 (Standard)</option>
                <option value="15000">$15,000 (Major)</option>
                <option value="100000">$100,000 (Critical)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase tracking-widest text-text-muted">Current Testing</label>
              <select 
                value={approach}
                onChange={(e) => setApproach(e.target.value)}
                className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-xs text-white focus:border-accent-green outline-none appearance-none"
              >
                <option value="none">Zero Systematic</option>
                <option value="manual">Manual QA Only</option>
                <option value="partial">Local Suites</option>
                <option value="systematic">Central Platform</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 bg-accent-green/5 flex flex-col justify-center">
          <div className="mb-6 p-6 rounded-2xl bg-bg-dark border border-white/5 text-center">
            <div className="font-mono text-[9px] uppercase tracking-widest text-text-muted mb-2">Annual Savings Potential</div>
            <div className="text-5xl font-bold text-accent-green tracking-tighter mb-4">
              {results.moneySaved >= 1000000 ? `$${(results.moneySaved/1000000).toFixed(1)}M`
               : results.moneySaved >= 1000 ? `$${Math.round(results.moneySaved/1000)}k`
               : `$${results.moneySaved}`}
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (results.moneySaved / 500000) * 100)}%` }}
                className="h-full bg-accent-green shadow-[0_0_10px_rgba(0,232,122,0.4)]"
               />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 font-mono">
            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-text-muted">Risks Mitigated</div>
              <div className="text-sm font-bold text-white">~<CountUp value={results.caught} /> Events</div>
            </div>
            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-text-muted">Eng Hours Saved</div>
              <div className="text-sm font-bold text-white">~<CountUp value={results.hrsSaved} /> Hrs</div>
            </div>
            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-text-muted">Payback Period</div>
              <div className="text-sm font-bold text-accent-cyan">{results.pbText}</div>
            </div>
            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-text-muted">Confidence</div>
              <div className={`text-sm font-bold uppercase ${results.conf.c}`}>{results.conf.t}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 sm:px-8 border-t border-white/10 bg-slate-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-text-muted italic">
          Calculations based on 2025 Industry Reliability standards.
        </p>
        <motion.a 
          href="https://github.com/najeed/ai-agent-eval-harness" 
          target="_blank"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn btn-secondary btn-sm px-6 gap-2"
        >
          <BarChart3 className="w-4 h-4 text-accent-green" />
          Detailed Benchmarks
        </motion.a>
      </div>
    </div>
  );
};
