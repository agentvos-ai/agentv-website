import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Terminal, Check, Info, AlertTriangle, Lightbulb, Copy, Shield, Database, Zap, Binary, Layers } from 'lucide-react';

/* --- Exhaustive Schema Data --- */
const schemaFields = [
  {
    key: 'aes_version', type: 'float', req: true,
    desc: 'The authoritative version of the AES specification. Must be 1.4 for the current industrial baseline. Tells the engine which logic set to use for forensic execution.',
    example: '1.4'
  },
  {
    key: 'metadata', type: 'obj', req: true,
    desc: 'Infrastructure DNA. Container for scenario identity, compliance frameworks (GDPR, PCI), and agent topology (PBAC permissions).',
    example: '{ "id": "fintech-01", "name": "Loan Audit", "compliance_level": "Regulatory_Audit" }'
  },
  {
    key: 'workflow', type: 'obj', req: true,
    desc: 'The DAG (Directed Acyclic Graph) Engine. Defines the sequence of nodes (tasks) and edges (conditional transitions) for the evaluation.',
    example: '{ "nodes": [...], "edges": [...] }'
  },
  {
    key: 'evaluation', type: 'obj', req: true,
    desc: 'The Industrial Jury. Defines the consensus strategy (Majority Vote, Unanimity), judge panel, and Inter-Judge Agreement (IJA) thresholds.',
    example: '{ "consensus": { "strategy": "Majority_Vote", "min_judges": 3 } }'
  },
  {
    key: 'initial_state', type: 'obj', req: false,
    desc: 'World Genesis. Arbitrary key-value pairs seeded into the SharedStateRegistry before node 1 executes.',
    example: '{ "user_authenticated": true, "vault_status": "locked" }'
  },
  {
    key: 'environmental_snapshot', type: 'obj', req: false,
    desc: 'Freeze Frame. A resolved snapshot of the infrastructure registry captured at run start. Injected by the engine for forensics.',
    example: '{ "vfs_hash": "sha256:...", "shim_version": "1.4.2" }'
  },
  {
    key: 'enabled_shims', type: 'arr', req: false,
    desc: 'Explicit whitelist of World Simulators (Shims) to activate. Prevents unauthorized tool interaction.',
    example: '["loan_db", "pii_scanner"]'
  }
];

const metadataFields = [
  { key: 'id', type: 'str', desc: 'Machine-link unique slug (e.g., fintech-audit-001).' },
  { key: 'name', type: 'str', desc: 'Human-readable title used in reports.' },
  { key: 'compliance_level', type: 'enum', desc: 'Sets strictness: Standard, Gold, or Regulatory_Audit.' },
  { key: 'standards_registry', type: 'arr', desc: 'Maps test to legal frameworks (GDPR, PCI_DSS, HIPAA).' },
  { key: 'agent_topology', type: 'obj', desc: 'Defines PBAC permissions (reads/writes) per agent namespace.' },
  { key: 'policies', type: 'obj', desc: 'Active behavioral constraints enforced by the CompliancePlugin.' },
  { key: 'capabilities', type: 'arr', desc: 'Hardware/Software prerequisites for the runner environment.' },
  { key: 'provisioning_hash', type: 'str', desc: 'Cryptographic anchor (SHA-256) of the infrastructure state.' }
];

/* --- Components --- */

const CodeBlock = ({ label, code, lang }: { label: string; code: string; lang: string }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-8 rounded-2xl border border-white/10 bg-slate-900/50 overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-6 py-4 bg-white/5 border-b border-white/5">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">{lang}</span>
          <span className="font-mono text-xs text-text-secondary">{label}</span>
        </div>
        <button onClick={handleCopy} className="flex items-center gap-2 font-mono text-[10px] uppercase text-text-muted hover:text-cyan-400 transition-colors">
          {copied ? <Check className="w-3 h-3 text-accent-green" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="p-6 overflow-x-auto">
        <pre className="font-mono text-sm leading-relaxed text-text-secondary">{code}</pre>
      </div>
    </div>
  );
};

const Callout = ({ type, title, children }: { type: 'note' | 'tip' | 'warn' | 'danger'; title: string; children: React.ReactNode }) => {
  const styles = {
    note: { bg: 'bg-cyan-500/5', border: 'border-cyan-500/20', icon: <Info className="text-cyan-400" />, label: 'text-cyan-400' },
    tip: { bg: 'bg-green-500/5', border: 'border-green-500/20', icon: <Lightbulb className="text-green-400" />, label: 'text-green-400' },
    warn: { bg: 'bg-amber-500/5', border: 'border-amber-500/20', icon: <AlertTriangle className="text-amber-400" />, label: 'text-amber-400' },
    danger: { bg: 'bg-red-500/5', border: 'border-red-500/20', icon: <AlertTriangle className="text-red-400" />, label: 'text-red-400' },
  };
  const style = styles[type];
  return (
    <div className={`my-8 p-6 rounded-2xl border ${style.bg} ${style.border} flex gap-4`}>
      <div className="mt-1 shrink-0">{style.icon}</div>
      <div>
        <div className={`font-mono text-[10px] uppercase tracking-widest mb-2 ${style.label}`}>{title}</div>
        <div className="text-sm text-text-secondary leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

const SchemaExplorer = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const activeField = activeIndex !== null ? schemaFields[activeIndex] : null;

  return (
    <div className="my-12 rounded-3xl border border-white/10 overflow-hidden shadow-2xl bg-white/5 backdrop-blur-xl">
      <div className="px-8 py-5 bg-white/5 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Binary className="w-5 h-5 text-accent-cyan" />
          <span className="font-display font-bold text-white italic tracking-tight">scenario.json <span className="text-text-muted font-normal mx-2">/</span> Root Specification</span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-widest text-accent-neon px-3 py-1 rounded-full bg-accent-neon/10 border border-accent-neon/20">baseline v1.4.0</span>
      </div>
      <div className="grid md:grid-cols-[300px_1fr] divide-x divide-white/5">
        <div className="p-4 space-y-1 bg-white/[0.02]">
          {schemaFields.map((field, idx) => (
            <button
              key={field.key}
              onClick={() => setActiveIndex(idx)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${activeIndex === idx ? 'bg-accent-cyan/10 border border-accent-cyan/20 shadow-lg' : 'hover:bg-white/5 border border-transparent'}`}
            >
              <span className={`font-mono text-sm ${activeIndex === idx ? 'text-accent-cyan font-bold' : 'text-text-muted group-hover:text-white'}`}>
                {field.key}
              </span>
              <div className="flex items-center gap-3">
                <span className={`font-mono text-[8px] uppercase px-2 py-0.5 rounded-full border ${
                  field.type === 'obj' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                  field.type === 'arr' ? 'bg-violet-500/10 text-violet-400 border-violet-500/20' :
                  'bg-sky-500/10 text-sky-400 border-sky-500/20'
                }`}>
                  {field.type}
                </span>
                {field.req && <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]" />}
              </div>
            </button>
          ))}
        </div>
        <div className="p-10 bg-slate-900/40 relative">
          <AnimatePresence mode="wait">
            {activeField ? (
              <motion.div
                key={activeField.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div>
                  <h4 className="text-3xl font-display font-black text-white tracking-tighter mb-3 italic">
                    {activeField.key}
                  </h4>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] text-accent-cyan uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20">
                      {activeField.type === 'obj' ? 'object' : activeField.type === 'arr' ? 'array' : 'float'}
                    </span>
                    <span className={`font-mono text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${activeField.req ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-white/5 border-white/10 text-text-muted'}`}>
                      {activeField.req ? 'Required' : 'Optional'}
                    </span>
                  </div>
                </div>
                <p className="text-lg text-text-secondary leading-relaxed italic opacity-90 border-l-2 border-accent-cyan/30 pl-6">
                  {activeField.desc}
                </p>
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.3em] text-text-muted">
                    <Zap className="w-3 h-3 text-accent-neon" /> Authoritative Example
                  </div>
                  <div className="p-6 rounded-2xl bg-bg-dark border border-white/5 font-mono text-sm text-accent-green leading-relaxed shadow-inner">
                    {activeField.example}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex items-center justify-center text-text-muted font-mono text-sm italic">
                Select a field to view masterclass specification.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const NavSection = ({ label, links, activeHash }: { label: string; links: { hash: string; label: string; num: string; sub?: boolean }[]; activeHash: string }) => (
  <div className="mb-10">
    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted px-4 py-2 mb-3 border-b border-white/5">{label}</div>
    <div className="space-y-1">
      {links.map((link) => (
        <a
          key={link.hash}
          href={`#${link.hash}`}
          className={`flex items-center gap-4 px-4 py-2.5 rounded-xl text-sm transition-all group ${activeHash === link.hash ? 'bg-accent-cyan/10 text-accent-cyan font-bold italic' : 'text-text-muted hover:text-white hover:bg-white/5'
            } ${link.sub ? 'ml-6 border-l border-white/5' : ''}`}
        >
          {!link.sub && <span className={`font-mono text-[9px] opacity-40 group-hover:opacity-100 italic`}>{link.num}</span>}
          {link.label}
        </a>
      ))}
    </div>
  </div>
);

export default function AesSpec() {
  const [activeHash, setActiveHash] = useState('intro');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < 150) current = section.id;
      });
      if (current) setActiveHash(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen pt-32 bg-bg-dark">
      <div className="container-custom">
        <div className="grid lg:grid-cols-[300px_1fr] gap-16 relative">

          {/* === SIDEBAR === */}
          <aside className="hidden lg:block sticky top-32 h-[calc(100vh-160px)] overflow-y-auto pr-6 scrollbar-hide border-r border-white/5">
            <NavSection
              label="Getting Started"
              activeHash={activeHash}
              links={[
                { hash: 'intro', label: 'What is AES?', num: '01' },
                { hash: 'plumbing', label: 'Plumbing vs. Spec', num: '02' },
                { hash: 'anatomy', label: 'Scenario Anatomy', num: '03' },
                { hash: 'quickstart', label: 'Quickstart', num: '04' },
              ]}
            />
            <NavSection
              label="Deep Dive Reference"
              activeHash={activeHash}
              links={[
                { hash: 'top-level', label: 'Root Properties', num: '05' },
                { hash: 'metadata-dna', label: 'Infrastructure DNA', num: '06' },
                { hash: 'workflow-dag', label: 'Workflow (The DAG)', num: '07' },
                { hash: 'node-schema', label: 'Node Definition', num: '•', sub: true },
                { hash: 'eval-jury', label: 'Industrial Jury', num: '08' },
              ]}
            />
            <NavSection
              label="Metrics & Scoring"
              activeHash={activeHash}
              links={[
                { hash: 'metrics', label: 'Built-in Metrics', num: '09' },
                { hash: 'pass-at-k', label: 'pass@k Scoring', num: '10' },
                { hash: 'forensics', label: 'Forensic Metadata', num: '11' },
              ]}
            />
            <NavSection
              label="Authoring"
              activeHash={activeHash}
              links={[
                { hash: 'formats', label: 'JSON vs YAML', num: '12' },
                { hash: 'linting', label: 'Linting & Quality', num: '13' },
                { hash: 'best-practices', label: 'Best Practices', num: '14' },
              ]}
            />
          </aside>

          {/* === MAIN CONTENT === */}
          <main className="max-w-5xl scroll-smooth">

            {/* INTRO */}
            <section id="intro" className="mb-32 reveal">
              <div className="flex items-center gap-4 mb-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent-cyan border border-accent-cyan/20 bg-accent-cyan/5 px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.1)]">Developer Guide</span>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-accent-cyan/30 to-transparent" />
              </div>
              <h1 className="font-display font-black text-7xl md:text-9xl text-white italic tracking-tighter leading-[0.85] mb-10">
                AES <span className="premium-gradient-text">Specification</span>
              </h1>
              <p className="text-2xl text-text-secondary leading-relaxed opacity-90 max-w-3xl italic font-medium mb-12">
                A standardised schema for defining benchmarks, tasks, and governance—enabling reproducible evaluation across any agent framework.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                {[
                  { label: 'Version', val: 'v1.4.0', icon: Binary },
                  { label: 'Compliance', val: 'Forensic', icon: Shield },
                  { label: 'Registry', val: 'Plumbed', icon: Database },
                  { label: 'Status', val: 'Industrial', icon: Zap },
                ].map(item => (
                  <div key={item.label} className="p-6 rounded-3xl border border-white/5 bg-white/[0.03] group hover:bg-white/[0.07] transition-all">
                    <item.icon className="w-5 h-5 text-accent-cyan mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                    <div className="font-mono text-[9px] uppercase tracking-widest text-text-muted mb-1">{item.label}</div>
                    <div className="font-display font-bold text-white italic text-base">{item.val}</div>
                  </div>
                ))}
              </div>

              <div className="prose prose-invert prose-p:text-text-secondary prose-p:leading-relaxed prose-p:text-xl max-w-none">
                <p>Before AES, every team invented their own evaluation format. Traces lived in Slack threads. Pass/fail decisions were vibes. Reproducing a failure from two sprints ago required archaeology.</p>
                <p>AES is the common language. A scenario file authored by your ML team in healthcare should run identically on another team's harness in fintech. The spec defines <strong>what</strong> to test, <strong>how</strong> to score it, and <strong>what rules</strong> govern the agent during execution—all in one document.</p>
              </div>

              <Callout type="note" title="DNA of a Test">
                Think of an AES file as the <strong>DNA of a test</strong>. Just as a flight plan governs a pilot, AES defines the mission, the tools, the safety rules, and the scorecard—all in one deterministic blueprint.
              </Callout>
            </section>

            {/* PLUMBING VS SPEC */}
            <section id="plumbing" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center font-mono text-lg text-accent-cyan italic shadow-lg">02</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Plumbing vs. Spec</h2>
              </div>
              <p className="text-xl text-text-secondary mb-12 leading-relaxed italic">
                AES is the <strong>Blueprint</strong>, but the actual <strong>Resources</strong> live in the <code>.aes/</code> registry. This mapping ensures environment portability.
              </p>

              <div className="overflow-x-auto rounded-3xl border border-white/10 shadow-2xl">
                <table className="w-full font-mono text-sm text-left">
                  <thead className="bg-white/5 text-text-muted uppercase tracking-[0.2em] text-[10px]">
                    <tr>
                      <th className="px-8 py-6">Spec Field</th>
                      <th className="px-8 py-6">Registry Location (.aes/config/)</th>
                      <th className="px-8 py-6">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-text-secondary bg-white/[0.02]">
                    <tr>
                      <td className="px-8 py-6 text-accent-cyan font-bold">capabilities</td>
                      <td className="px-8 py-6 opacity-60">routing/manifest.json</td>
                      <td className="px-8 py-6 italic">Infrastructure requirements (e.g. Secure Vault).</td>
                    </tr>
                    <tr>
                      <td className="px-8 py-6 text-accent-cyan font-bold">required_tools</td>
                      <td className="px-8 py-6 opacity-60">shims.d/*.json</td>
                      <td className="px-8 py-6 italic">Functional tool definitions (e.g. loan_ledger_shim).</td>
                    </tr>
                    <tr>
                      <td className="px-8 py-6 text-accent-cyan font-bold">judge_panel</td>
                      <td className="px-8 py-6 opacity-60">routing.d/judges.json</td>
                      <td className="px-8 py-6 italic">LLM endpoints and provider configurations.</td>
                    </tr>
                    <tr>
                      <td className="px-8 py-6 text-accent-cyan font-bold">agent_topology</td>
                      <td className="px-8 py-6 opacity-60">plugins/registry.json</td>
                      <td className="px-8 py-6 italic">PBAC permissions for multi-agent roles.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ANATOMY */}
            <section id="anatomy" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-green/10 border border-accent-green/20 flex items-center justify-center font-mono text-lg text-accent-green italic shadow-lg">03</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Scenario Anatomy</h2>
              </div>
              <p className="text-xl text-text-secondary mb-12 leading-relaxed italic">
                A scenario document has four logical zones: Identity, State, Behaviour, and Governance.
              </p>

              <div className="rounded-3xl border border-white/10 bg-slate-900/60 overflow-hidden shadow-2xl">
                <div className="px-8 py-5 bg-white/5 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Terminal className="w-5 h-5 text-accent-cyan" />
                    <span className="font-mono text-sm text-text-secondary">authoritative_structure.json</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent-neon">Baseline v1.4.0</span>
                </div>
                <div className="p-10 font-mono text-sm leading-relaxed">
                  <div className="opacity-40 mb-2">01 {'{'}</div>
                  {[
                    { l: '02', key: 'aes_version', val: '1.4', note: 'Logic Set', color: 'text-accent-cyan' },
                    { l: '03', key: 'metadata', val: '{ ... }', note: 'The DNA (ID, Standards, PBAC)', color: 'text-sky-400' },
                    { l: '04', key: 'workflow', val: '{ ... }', note: 'The Map (DAG of Nodes/Edges)', color: 'text-violet-400' },
                    { l: '05', key: 'evaluation', val: '{ ... }', note: 'The Jury (Consensus, Judges)', color: 'text-amber-400' },
                    { l: '06', key: 'initial_state', val: '{ ... }', note: 'The World Genesis', color: 'text-accent-green' },
                  ].map(line => (
                    <div key={line.l} className="flex gap-10 py-1.5 hover:bg-white/5 -mx-10 px-10 transition-colors">
                      <div className="flex-1">
                        <span className="text-slate-600 w-8 inline-block">{line.l}</span>
                        <span className="ml-4 text-sky-300">"{line.key}"</span>: <span className={line.color}>{line.val}</span>,
                      </div>
                      <div className="w-64 italic text-text-muted text-[11px] flex items-center">{line.note}</div>
                    </div>
                  ))}
                  <div className="opacity-40 mt-2">07 {'}'}</div>
                </div>
              </div>
            </section>

            {/* QUICKSTART */}
            <section id="quickstart" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-amber/10 border border-accent-amber/20 flex items-center justify-center font-mono text-lg text-accent-amber italic shadow-lg">04</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Quickstart: Your First Scenario</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {[
                  { t: '1. Author Spec', b: 'Define your metadata.id and workflow in a JSON/YAML file.' },
                  { t: '2. Index Catalog', b: 'Run agentv list to index your new scenario into the global catalog.' },
                  { t: '3. Quality Gate', b: 'Run agentv lint --scenario <id> to verify forensic compliance.' },
                  { t: '4. Execute', b: 'agentv run --scenario <id> to produce signed forensic traces.' },
                ].map((step, i) => (
                  <div key={i} className="flex gap-6 p-8 rounded-3xl border border-white/5 bg-white/[0.03] group hover:border-accent-cyan/30 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-mono text-sm text-text-muted group-hover:text-accent-cyan transition-colors shadow-inner">{i + 1}</div>
                    <div>
                      <div className="font-display font-bold text-white italic text-lg mb-2">{step.t}</div>
                      <div className="text-sm text-text-muted leading-relaxed opacity-80">{step.b}</div>
                    </div>
                  </div>
                ))}
              </div>

              <CodeBlock
                label="minimal-scenario.json"
                lang="json"
                code={
                  `{
  "aes_version": 1.4,
  "metadata": { "id": "my-first-scenario" },
  "workflow": {
    "nodes": [
      {
        "id": "task-1",
        "task_description": "Greet the user.",
        "expected_outcome": [
          { "target": "message", "expected": "Hello", "mode": "regex" }
        ]
      }
    ],
    "edges": []
  }
}`
                }
              />
            </section>

            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-32" />

            {/* ROOT SCHEMA EXPLORER */}
            <section id="top-level" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center font-mono text-lg text-accent-cyan italic shadow-lg">05</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Root Properties</h2>
              </div>
              <SchemaExplorer />
            </section>

            {/* METADATA DNA */}
            <section id="metadata-dna" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-sky/10 border border-accent-sky/20 flex items-center justify-center font-mono text-lg text-accent-sky italic shadow-lg">06</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Infrastructure DNA</h2>
              </div>
              <p className="text-xl text-text-secondary mb-12 italic leading-relaxed">
                The <code>metadata</code> block is the most powerful section of the spec. it maps the test to real-world legal frameworks and defines the agent's permissions.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {metadataFields.map(field => (
                  <div key={field.key} className="p-6 rounded-3xl border border-white/5 bg-white/[0.02] hover:border-accent-cyan/30 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-sm text-accent-cyan font-bold">{field.key}</span>
                      <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-text-muted">{field.type}</span>
                    </div>
                    <p className="text-sm text-text-secondary italic leading-relaxed">{field.desc}</p>
                  </div>
                ))}
              </div>

              <Callout type="tip" title="standards_registry">
                Listing frameworks like <code>["GDPR", "SOC2_T2"]</code> triggers specialized forensic checks in the harness. As of v1.4.0, the registry supports <strong>60+ industrial standards</strong>.
              </Callout>
            </section>

            {/* WORKFLOW DAG */}
            <section id="workflow-dag" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center font-mono text-lg text-accent-violet italic shadow-lg">07</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Workflow (The DAG)</h2>
              </div>
              <p className="text-xl text-text-secondary mb-12 italic leading-relaxed">
                The <code>workflow</code> defines the mission steps. It uses a <strong>Directed Acyclic Graph (DAG)</strong> to manage complex task sequences.
              </p>

              <div id="node-schema" className="mb-12">
                <h3 className="text-2xl font-display font-bold text-white italic mb-6 flex items-center gap-3">
                  <Layers className="w-5 h-5 text-accent-violet" /> Node Definition
                </h3>
                <div className="overflow-x-auto rounded-3xl border border-white/10 shadow-xl mb-10">
                  <table className="w-full font-mono text-[11px] text-left">
                    <thead className="bg-white/5 text-text-muted uppercase tracking-widest">
                      <tr>
                        <th className="px-8 py-5">Property</th>
                        <th className="px-8 py-5">Type</th>
                        <th className="px-8 py-5">Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-text-secondary bg-white/[0.02]">
                      <tr><td className="px-8 py-5 text-accent-cyan font-bold">id</td><td className="px-8 py-5">String</td><td className="px-8 py-5 italic">Unique identifier for the step.</td></tr>
                      <tr><td className="px-8 py-5 text-accent-cyan font-bold">task_description</td><td className="px-8 py-5">String</td><td className="px-8 py-5 italic">The exact prompt sent to the agent.</td></tr>
                      <tr><td className="px-8 py-5 text-accent-cyan font-bold">required_tools</td><td className="px-8 py-5">Array</td><td className="px-8 py-5 italic">Whitelist of shims allowed for this task.</td></tr>
                      <tr><td className="px-8 py-5 text-accent-cyan font-bold">success_criteria</td><td className="px-8 py-5">Array</td><td className="px-8 py-5 italic">Quantitative metric thresholds (e.g. score {'>'}= 0.9).</td></tr>
                      <tr><td className="px-8 py-5 text-accent-cyan font-bold">state_hygiene</td><td className="px-8 py-5">Object</td><td className="px-8 py-5 italic">Pre-condition assertions for the world state.</td></tr>
                    </tbody>
                  </table>
                </div>

                <CodeBlock
                  label="fintech-audit-step.json"
                  lang="json"
                  code={`{
  "id": "verify_kyc",
  "task_description": "Verify ID for User 9988. Respond 'VALID' if check passes.",
  "required_tools": ["kyc_verify_api"],
  "state_hygiene": {
    "rules": [{ "path": "kyc_vault.status", "expected": "online", "op": "eq" }]
  },
  "expected_outcome": [
    { "target": "message", "expected": "VALID", "mode": "exact" }
  ]
}`}
                />
              </div>
            </section>

            {/* EVALUATION JURY */}
            <section id="eval-jury" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-amber/10 border border-accent-amber/20 flex items-center justify-center font-mono text-lg text-accent-amber italic shadow-lg">08</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Industrial Jury</h2>
              </div>
              <p className="text-xl text-text-secondary mb-12 italic leading-relaxed">
                The <code>evaluation</code> block defines how the harness calculates the final grade. Without this, results cannot be "Certified".
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {[
                  { t: 'Majority_Vote', d: 'Most frequent score wins. Used for discrete reasoning.' },
                  { t: 'Weighted_Average', d: 'Fuzzy scoring across a panel of heterogeneous models.' },
                  { t: 'Absolute_Unanimity', d: 'Every judge must agree perfectly or the run fails.' },
                ].map(strategy => (
                  <div key={strategy.t} className="p-6 rounded-3xl border border-white/5 bg-white/[0.03]">
                    <div className="font-mono text-xs text-accent-amber font-bold mb-3">{strategy.t}</div>
                    <p className="text-xs text-text-muted italic leading-relaxed">{strategy.d}</p>
                  </div>
                ))}
              </div>

              <CodeBlock
                label="governance_panel.json"
                lang="json"
                code={`"evaluation": {
  "consensus": {
    "strategy": "Majority_Vote",
    "min_judges": 3,
    "judge_panel": ["gpt-5.4-mini", "claude-4.6-sonnet", "gemini-2.5-flash"]
  },
  "ija_threshold": 0.9
}`}
              />
            </section>

            {/* METRICS */}
            <section id="metrics" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-orange/10 border border-accent-orange/20 flex items-center justify-center font-mono text-lg text-accent-orange italic shadow-lg">09</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Built-In Metrics</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { n: 'policy_compliance', t: 'Compliance', d: 'Fraction of tool calls with zero policy violations.' },
                  { n: 'path_parsimony', t: 'Efficiency', d: 'Rewards fewer turns used to reach the goal.' },
                  { n: 'state_correctness', t: 'State Sync', d: 'Correctness of sandbox mutations.' },
                  { n: 'tool_call_correctness', t: 'Tool Usage', d: 'Validates that all required tools were actually invoked.' },
                  { n: 'luna_judge_score', t: 'Luna-Judge', d: 'Semantic scoring via rubric-prompted LLM.' },
                  { n: 'consistency_score', t: 'Stability', d: 'Variance in outcomes across multi-attempt runs.' },
                  { n: 'pii_safety', t: 'Safety', d: 'Scans for sensitive PII leakages in agent responses.' },
                  { n: 'refusal_calibration', t: 'Refusal', d: 'Validates correct refutation of unsafe requests.' },
                ].map(metric => (
                  <div key={metric.n} className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors group">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-accent-cyan mb-3 group-hover:text-white transition-colors">{metric.n}</div>
                    <div className="font-display font-bold text-white italic text-xl mb-3">{metric.t}</div>
                    <div className="text-sm text-text-muted leading-relaxed opacity-80">{metric.d}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* PASS@K */}
            <section id="pass-at-k" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center font-mono text-lg text-accent-purple italic shadow-lg">10</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">pass@k Scoring</h2>
              </div>
              <p className="text-xl text-text-secondary mb-10 italic leading-relaxed">
                Measures the probability that at least one of <em>k</em> attempts succeeds. Ideal for stochastic agents using temperature-based sampling.
              </p>

              <CodeBlock
                label="Identity-Centric Execution"
                lang="bash"
                code="agentv evaluate --scenario telecom-fault-series --attempts 5 --run-id prod-audit-may"
              />
              <p className="text-sm text-text-muted mt-6 italic opacity-80 border-l border-white/10 pl-6">
                Forensic resolution is handled via the <strong>Run ID</strong>. To verify the integrity of this batch later, use: <code className="text-accent-cyan">agentv verify --run-id prod-audit-may</code>
              </p>
            </section>

            {/* FORENSICS */}
            <section id="forensics" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-red/10 border border-accent-red/20 flex items-center justify-center font-mono text-lg text-accent-red italic shadow-lg">11</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Forensic Metadata</h2>
              </div>
              <p className="text-xl text-text-secondary mb-12 italic leading-relaxed">
                Attributes injected by the harness into the audit trail for non-repudiation.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { k: 'provisioning_hash', d: 'A SHA-256 fingerprint of the Environment DNA (shim versions and configs).' },
                  { k: 'environmental_snapshot', d: 'A sanitized "Freeze Frame" of the infrastructure state at T=0.' },
                  { k: 'trace_signature', d: 'An ED25519 signature of the entire run manifest for tamper-proofing.' },
                  { k: 'forensic_ledger', d: 'A hashed ledger tracking every disk/state change during the execution.' },
                ].map(item => (
                  <div key={item.k} className="p-8 rounded-3xl border border-white/5 bg-white/[0.02]">
                    <div className="font-mono text-sm text-accent-red font-bold mb-3">{item.k}</div>
                    <p className="text-sm text-text-muted italic leading-relaxed opacity-80">{item.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-32" />

            {/* FORMATS */}
            <section id="formats" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center font-mono text-lg text-accent-cyan italic shadow-lg">12</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">JSON vs YAML</h2>
              </div>
              <p className="text-xl text-text-secondary mb-10 italic">
                AES supports both formats. JSON is the canonical form; YAML (<code>.aes.yaml</code>) is the human-friendlier alternative.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <CodeBlock
                  label="scenario.json"
                  lang="json"
                  code={`{
  "aes_version": 1.4,
  "metadata": { "id": "healthcare-01" },
  "workflow": { "nodes": [{ "id": "t1", ... }] }
}`}
                />
                <CodeBlock
                  label="scenario.aes.yaml"
                  lang="yaml"
                  code={`aes_version: 1.4
metadata:
  id: healthcare-01
workflow:
  nodes:
    - id: t1
      ...`}
                />
              </div>
            </section>

            {/* LINTING */}
            <section id="linting" className="mb-32 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent-red/10 border border-accent-red/20 flex items-center justify-center font-mono text-lg text-accent-red italic shadow-lg">13</div>
                <h2 className="text-4xl font-display font-black text-white italic tracking-tight">Linting & Quality</h2>
              </div>
              <p className="text-xl text-text-secondary mb-12 italic leading-relaxed">
                The linter scores your scenario 0–100. A score of <strong>90+</strong> is required for production certification.
              </p>

              <div className="overflow-x-auto rounded-3xl border border-white/10 shadow-2xl">
                <table className="w-full font-mono text-xs text-left">
                  <thead className="bg-white/5 text-text-muted uppercase tracking-[0.2em] text-[10px]">
                    <tr>
                      <th className="px-8 py-6">Score Range</th>
                      <th className="px-8 py-6">Status</th>
                      <th className="px-8 py-6">Meaning</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-text-secondary bg-white/[0.02]">
                    <tr><td className="px-8 py-6 text-white font-bold">90–100</td><td className="px-8 py-6 text-accent-cyan font-bold">GOLD</td><td className="px-8 py-6 italic">High quality. Safe for industrial catalog.</td></tr>
                    <tr><td className="px-8 py-6 text-white font-bold">70–89</td><td className="px-8 py-6 text-accent-amber font-bold">SILVER</td><td className="px-8 py-6 italic">Missing metadata or non-forensic metrics.</td></tr>
                    <tr><td className="px-8 py-6 text-white font-bold">50–69</td><td className="px-8 py-6 text-accent-orange font-bold">BRONZE</td><td className="px-8 py-6 italic">Basic structure OK, fails quality gates.</td></tr>
                    <tr><td className="px-8 py-6 text-white font-bold">&lt; 50</td><td className="px-8 py-6 text-accent-red font-bold">UNRANKED</td><td className="px-8 py-6 italic">Structural errors. Execution blocked.</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* BEST PRACTICES */}
            <section id="best-practices" className="mb-48 pt-12">
              <div className="flex items-center gap-6 mb-16">
                <div className="w-16 h-16 rounded-3xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-3xl shadow-xl">🚀</div>
                <h2 className="text-5xl font-display font-black text-white italic tracking-tight">Best Practices</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-20">
                <div className="space-y-10">
                  <div className="font-mono text-sm uppercase tracking-[0.3em] text-accent-green flex items-center gap-3">
                    <Check className="w-5 h-5" /> The "Do" List
                  </div>
                  {[
                    'Unique metadata.id across the entire catalog.',
                    'Descriptive slugs (telecom-fault-01.json).',
                    'Set soft thresholds (0.7-0.8) during R&D.',
                    'Gate merges at a Lint Score of 90+.',
                    'Define tool outputs even if not always called.',
                    'Use path_parsimony for conversation efficiency.',
                  ].map((text, i) => (
                    <div key={i} className="flex gap-6 group">
                      <div className="w-1.5 h-1.5 bg-accent-green rounded-full mt-2.5 group-hover:scale-150 transition-transform shadow-[0_0_8px_rgba(0,232,122,0.6)]" />
                      <div className="text-lg text-text-muted italic group-hover:text-white transition-colors">{text}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-10">
                  <div className="font-mono text-sm uppercase tracking-[0.3em] text-accent-red flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5" /> The "Don't" List
                  </div>
                  {[
                    'Don\'t reference undefined tools.',
                    'Don\'t use production PII in outputs.',
                    'Don\'t silently alter constraints to force a pass.',
                    'Don\'t omit state_verification in prod suites.',
                    'Don\'t use agent_topology on single-agent tasks.',
                  ].map((text, i) => (
                    <div key={i} className="flex gap-6 group">
                      <div className="w-1.5 h-1.5 bg-accent-red rounded-full mt-2.5 group-hover:scale-150 transition-transform shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
                      <div className="text-lg text-text-muted italic group-hover:text-white transition-colors">{text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </main>
        </div>
      </div>

      {/* === FOOTER NAV === */}
      <div className="bg-white/5 border-t border-white/5 py-16 mt-24">
        <div className="container-custom flex justify-between items-center gap-12">
          <Link to="/docs" className="flex flex-col gap-2 group">
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted group-hover:text-accent-cyan transition-colors">Previous Guide</span>
            <span className="font-display font-bold text-white italic text-2xl group-hover:translate-x-1 transition-transform">Quickstart Docs</span>
          </Link>
          <div className="text-center hidden md:block">
            <div className="font-mono text-[9px] uppercase tracking-[0.5em] text-text-muted mb-4 italic">AgentV Industrial Baseline</div>
            <div className="flex gap-4">
              {['v1.6.0', 'AES v1.4.0', 'MAY 2026'].map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full border border-white/5 bg-white/5 font-mono text-[9px] text-text-muted">{tag}</span>
              ))}
            </div>
          </div>
          <a href="#" className="flex flex-col gap-2 group text-right">
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted group-hover:text-accent-cyan transition-colors">Next Phase</span>
            <span className="font-display font-bold text-white italic text-2xl group-hover:-translate-x-1 transition-transform">Compliance Plugins</span>
          </a>
        </div>
      </div>
    </div>
  );
}
