import { motion } from 'framer-motion';
import { Check, AlertCircle, X, ShieldCheck } from 'lucide-react';

const comparisonData = [
  { module: 'Core Architecture', community: '✅ Eval Engine, Hooks, JSON Schemas', enterprise: '✅ Enterprise Service Bus Integration' },
  { module: 'Industry Benchmark Set', community: '✅ 5,000+ Starter Scenarios', enterprise: '✅ Prioritized Scenario Updates' },
  { module: 'Reliability Metrics', community: '✅ pass@k multi-attempt scoring', enterprise: '✅ Persistent Leaderboards & Consensus' },
  { module: 'Scenario Mutations', community: '🔶 Basic (Typos & Ambiguity)', enterprise: '✅ Adversarial Fuzzing & Prompt Injections' },
  { module: 'Execution Security', community: '🔶 Basic Path/Shell Gating', enterprise: '✅ Tool Sandboxing & Context Payload Caps' },
  { module: 'Privacy Protections', community: '❌ No', enterprise: '✅ Automatic PII Scanning & Redaction' },
  { module: 'Simulation', community: '🔶 Real API required', enterprise: '✅ High-Fidelity Labs (Bank, EHR/HL7, CRM)' },
  { module: 'Compliance Suites', community: '❌ No', enterprise: '✅ Turn-key Packs (HIPAA, FINRA, GDPR, PCI)' },
  { module: 'Observability', community: '🔶 Terminal output', enterprise: '✅ OTEL Drift Alerts & Jira Auto-Ticketing' },
  { module: 'Defensibility Governance', community: '❌ No', enterprise: '✅ WORM Audit Logs & Cryptographic Traces' },
  { module: 'Integrity Checks', community: '❌ No', enterprise: '✅ AES Scenario Merkle Sync' },
  { module: 'Admin Console & GUI', community: '✅ Local React Native App', enterprise: '✅ Hot-Swappable SSO & Enterprise Plugins' },
  { module: 'Reproduction Workflow', community: '🔶 JSONL Only', enterprise: '✅ Interactive Flight Recorder & Jupyter Export' },
  { module: 'Parallel Engine', community: '🔶 Sequential only', enterprise: '✅ Ray Integration for Distributed Runs' },
  { module: 'Interactive Triage', community: '🔶 Heuristic only', enterprise: '✅ Human Annotation & Trace Tagging' },
  { module: 'Advanced Sandbox', community: '🔶 Basic Path/Shell Gating', enterprise: '✅ Docker Containerization & Red-Team Probes' },
  { module: 'Auth & Governance', community: '❌ None', enterprise: '✅ OIDC SSO, RBAC, Managed Leaderboards' },
];

const Icon = ({ text }: { text: string }) => {
  if (text.startsWith('✅')) return <Check className="w-4 h-4 text-accent-green" />;
  if (text.startsWith('🔶')) return <AlertCircle className="w-4 h-4 text-accent-orange" />;
  if (text.startsWith('❌')) return <X className="w-4 h-4 text-red-500/50" />;
  return null;
};

const FeatureComparison = () => {
  return (
    <div className="mt-32">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold tracking-tighter mb-4">Detailed <span className="premium-gradient-text">Edition Comparison</span></h2>
        <p className="text-text-secondary">Compare the capabilities of our Open Core Community Edition and the Enterprise Suite.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-white/10">
              <th className="py-6 px-4 text-left text-xs font-bold uppercase tracking-widest text-text-muted">Feature Module</th>
              <th className="py-6 px-4 text-left text-xs font-bold uppercase tracking-widest text-accent-blue bg-accent-blue/5">Community Edition (OSS)</th>
              <th className="py-6 px-4 text-left text-xs font-bold uppercase tracking-widest text-accent-green bg-accent-green/5">Enterprise Edition</th>
            </tr>
          </thead>
          <tbody>
            {comparisonData.map((row, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                <td className="py-6 px-4 text-sm font-bold text-text-primary group-hover:text-white transition-colors">
                  {row.module}
                </td>
                <td className="py-6 px-4 bg-white/[0.01]">
                  <div className="flex items-center gap-3">
                    <Icon text={row.community} />
                    <span className="text-sm text-text-secondary">{row.community.substring(2)}</span>
                  </div>
                </td>
                <td className="py-6 px-4 bg-accent-green/[0.01]">
                  <div className="flex items-center gap-3">
                    <Icon text={row.enterprise} />
                    <span className="text-sm text-white font-medium">{row.enterprise.substring(2)}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">
        <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-green" /> Full Capability</div>
        <div className="flex items-center gap-2"><AlertCircle className="w-3.5 h-3.5 text-accent-orange" /> Basic / OSS Only</div>
        <div className="flex items-center gap-2"><X className="w-3.5 h-3.5 text-red-500/50" /> Enterprise Only</div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-24 p-12 rounded-[2.5rem] bg-gradient-to-br from-bg-dark to-accent-blue/10 border border-white/10 relative overflow-hidden text-center"
      >
        <div className="absolute top-0 right-0 p-8 text-accent-blue/5">
          <ShieldCheck className="w-48 h-48 rotate-12" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h3 className="text-3xl font-bold tracking-tighter mb-6 italic">Looking for Production-Grade Reliability?</h3>
          <p className="text-lg text-text-secondary mb-10 leading-relaxed">
            The Enterprise Edition guarantees that you can safely evaluate agents over sensitive datasets without exposing credentials or executing dangerous code, backed by mathematical proof of non-repudiation.
          </p>
          <button className="btn btn-primary px-10 py-4 text-lg bg-accent-blue hover:bg-accent-blue/90">
            Request Enterprise Access
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default FeatureComparison;
