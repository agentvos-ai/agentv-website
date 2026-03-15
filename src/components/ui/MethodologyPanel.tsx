import { ShieldCheck, Database, RefreshCw, BarChart3 } from 'lucide-react';
import leaderboardData from '../../data/leaderboard.json';

const MethodologyPanel = () => {
  const meta = leaderboardData.methodology;

  return (
    <div className="space-y-6">
      <div className="glass-card bg-slate-900/40 p-6 border-white/5 space-y-8">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 flex items-center justify-center shrink-0 border border-accent-indigo/20">
            <Database className="w-6 h-6 text-accent-indigo" />
          </div>
          <div>
            <h4 className="font-bold text-white mb-1">Scenario Corpus</h4>
            <p className="text-xs text-text-muted leading-relaxed">
              Models are tested against {meta.scenarios.toLocaleString()} unique industrial scenarios across {meta.industries} sectors.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-green/10 flex items-center justify-center shrink-0 border border-accent-green/20">
            <RefreshCw className="w-6 h-6 text-accent-green" />
          </div>
          <div>
            <h4 className="font-bold text-white mb-1">Statistical Significance</h4>
            <p className="text-xs text-text-muted leading-relaxed">
              Every scenario is run {meta.runs_per_model} times per model to eliminate variance and ensure 99.9% confidence intervals.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center shrink-0 border border-accent-blue/20">
            <BarChart3 className="w-6 h-6 text-accent-blue" />
          </div>
          <div>
            <h4 className="font-bold text-white mb-1">Deterministic Replay</h4>
            <p className="text-xs text-text-muted leading-relaxed">
              All traces are cryptographically signed and stored with SHA-256 state-parity verification for reproducibility.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-purple/10 flex items-center justify-center shrink-0 border border-accent-purple/20">
            <ShieldCheck className="w-6 h-6 text-accent-purple" />
          </div>
          <div>
            <h4 className="font-bold text-white mb-1">Industry Evaluation Range</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {['Fintech', 'Healthcare', 'Supply Chain', 'Legal', 'Adversarial'].map(tag => (
                <span key={tag} className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-white/5 rounded-md border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-accent-indigo/5 border border-accent-indigo/10">
        <p className="text-[10px] text-text-muted font-mono leading-relaxed italic">
          "The AgentEval Model Wars represent the most rigorous independent audit framework for autonomous agents in existence today."
        </p>
      </div>
    </div>
  );
};

export default MethodologyPanel;
