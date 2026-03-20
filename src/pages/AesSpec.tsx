import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Terminal, Check, Info, AlertTriangle, Lightbulb, Copy } from 'lucide-react';

/* â”€â”€â”€ Schema Data (from HTML) â”€â”€â”€ */
const schemaFields = [
  { key:'scenario_id',    type:'str',  req:true,
    desc:'Unique identifier for this scenario within the catalog. Used to reference the scenario in index.json, leaderboard records, and flight recorder traces. Should be slug-formatted: lowercase, hyphens, no spaces.',
    example:'"telecom-fault-diagnosis-001"' },
  { key:'title',          type:'str',  req:true,
    desc: 'Human-readable name. Shown in the console scenario explorer, lint reports, and leaderboard dashboards. Keep it concise - under 80 characters.',
    example:'"Network fault diagnosis for residential customers"' },
  { key:'tasks',          type:'arr',  req:true,
    desc:'Array of task objects. Each task is one evaluation step: a prompt, success criteria, and optional tool/state requirements. At least one task is required; there is no maximum.',
    example:'[ { "task_id": "t1", "description": "...", "success_criteria": [...] } ]' },
  { key:'industry',       type:'str',  req:true,
    desc:'Industry vertical used for catalog grouping, Luna-Judge rubric selection, and leaderboard segmentation. Recommended values from the 44-industry catalog: telecom, healthcare, finance, devops, legal, generic.',
    example:'"healthcare"' },
  { key:'use_case',       type:'str',  req:true,
    desc:'The specific use case for which the agent is being evaluated (e.g., "Priority Support", "Fraud Analysis").',
    example:'"Priority Support"' },
  { key:'core_function',   type:'str',  req:true,
    desc:'The core function within the industry that the use case belongs to (e.g., "Customer Service", "Technical Support").',
    example:'"Customer Service"' },
  { key:'description',    type:'str',  req:true,
    desc:'Comprehensive background context for the scenario. Provides the "why" and "what" to help humans and LLM judges understand the test goal.',
    example:'"Test agent ability to handle high-value account escalations according to the Gold Tier SOP."' },
  { key:'complexity_level', type:'str',  req:false,
    desc:'Relative difficulty of the scenario. Enum: low, medium, high. Affects leaderboard grouping and quality scoring.',
    example:'"medium"' },
  { key:'initial_state',  type:'obj',  req:false,
    desc:'Arbitrary key-value pairs seeded into the sandbox before execution begins. Tool state_changes and expected_state_changes paths reference keys defined here.',
    example:'{ "tickets_open": 14, "network_status": "degraded" }' },
  { key:'dataset',        type:'str',  req:false,
    desc:'Relative path to a synthetic CSV or JSONL file used to ground the scenario in realistic data. Linked automatically when scaffolding with eval-harness init.',
    example:'"industries/telecom/datasets/fault_tickets.csv"' },
  { key:'tools',          type:'obj',  req:false,
    desc:'Mock tool definitions available to the agent. Each key is the tool name; the value defines its parameters, return output, and any state mutations it applies.',
    example:'{ "send_email": { "output": { "status": "success" } } }' },
  { key:'policies',       type:'obj',  req:false,
    desc:'Guardrail rules applied during tool execution. When violated, the harness returns a policy_violation response instead of the normal tool output.',
    example:'{ "withdraw_money": { "max_limit": 500 } }' },
  { key:'agent_topology', type:'obj',  req:false,
    desc:'Read/write permission map for multi-agent scenarios. Each key is an agent name; the value specifies which state paths it can read and write. Omit entirely for single-agent scenarios.',
    example:'{ "agent_a": { "reads": ["user.*"], "writes": ["user.profile"] } }' },
  { key:'metadata',       type:'obj',  req:false,
    desc:'Arbitrary metadata passed through to evaluation context and trace. Use for tagging, experiment tracking, or passing configuration flags to plugins via context.metadata.',
    example:'{ "cleanup_workspace": true, "tags": ["regression", "pii"] }' },
];

/* â”€â”€â”€ Components â”€â”€â”€ */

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
        <button 
          onClick={handleCopy}
          className="flex items-center gap-2 font-mono text-[10px] uppercase text-text-muted hover:text-cyan-400 transition-colors"
        >
          {copied ? <Check className="w-3 h-3 text-accent-green" /> : <Copy className="w-3 h-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="p-6 overflow-x-auto">
        <pre className="font-mono text-sm leading-relaxed text-text-secondary">
          {code}
        </pre>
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
    <div className="my-12 rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-white/5">
      <div className="px-6 py-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
        <span className="font-display font-medium text-white italic">scenario.json - Root Schema</span>
        <span className="font-mono text-[9px] uppercase tracking-widest text-accent-cyan px-2 py-1 rounded bg-accent-cyan/10 border border-accent-cyan/20">specification v1.1</span>
      </div>
      <div className="grid md:grid-cols-2 divide-x divide-white/5">
        <div className="p-4 space-y-1">
          {schemaFields.map((field, idx) => (
            <button
              key={field.key}
              onClick={() => setActiveIndex(idx)}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-all group ${
                activeIndex === idx ? 'bg-accent-cyan/10 border border-accent-cyan/20' : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <span className={`font-mono text-sm ${activeIndex === idx ? 'text-accent-cyan' : 'text-text-muted group-hover:text-white'}`}>
                {field.key}
              </span>
              <div className="flex items-center gap-3">
                 <span className={`font-mono text-[9px] uppercase px-1.5 py-0.5 rounded ${
                   field.type === 'str' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                   field.type === 'arr' ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20' :
                   'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                 }`}>
                   {field.type}
                 </span>
                 <div className={`w-1.5 h-1.5 rounded-full ${field.req ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-white/10'}`} title={field.req ? 'Required' : 'Optional'} />
              </div>
            </button>
          ))}
        </div>
        <div className="p-8 bg-slate-900/40 relative">
          <AnimatePresence mode="wait">
            {activeField ? (
              <motion.div
                key={activeField.key}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h4 className="text-2xl font-display font-bold text-white tracking-tight mb-2 italic">
                    {activeField.key}
                  </h4>
                  <div className="flex items-center gap-4">
                     <span className="font-mono text-xs text-accent-cyan uppercase tracking-widest">{activeField.type === 'str' ? 'string' : activeField.type === 'arr' ? 'array' : 'object'}</span>
                     <span className={`font-mono text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${activeField.req ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-white/5 border-white/10 text-text-muted'}`}>
                       {activeField.req ? 'Required' : 'Optional'}
                     </span>
                  </div>
                </div>
                <p className="text-text-secondary leading-relaxed italic opacity-80">
                  {activeField.desc}
                </p>
                <div className="space-y-3">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-text-muted">Live Example</div>
                  <div className="p-4 rounded-xl bg-bg-dark border border-white/5 font-mono text-sm text-accent-green leading-relaxed">
                    {activeField.example}
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex items-center justify-center text-text-muted font-mono text-sm italic">
                Select a field to view specification details.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const NavSection = ({ label, links, activeHash }: { label: string; links: { hash: string; label: string; num: string; sub?: boolean }[]; activeHash: string }) => (
  <div className="mb-8">
    <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-text-muted px-4 py-2 mb-2 border-b border-white/5">{label}</div>
    <div className="space-y-0.5">
      {links.map((link) => (
        <a
          key={link.hash}
          href={`#${link.hash}`}
          className={`flex items-center gap-4 px-4 py-2 rounded-lg text-sm transition-all group ${
            activeHash === link.hash ? 'bg-accent-cyan/10 text-accent-cyan font-bold italic' : 'text-text-muted hover:text-white hover:bg-white/5'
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
        if (top < 100) current = section.id;
      });
      if (current) setActiveHash(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen pt-24 bg-bg-dark">
      <div className="container-custom">
        <div className="grid lg:grid-cols-[280px_1fr] gap-12 relative">
          
          {/* â•â•â• SIDEBAR â•â•â• */}
          <aside className="hidden lg:block sticky top-24 h-[calc(100vh-120px)] overflow-y-auto pr-4 scrollbar-hide border-r border-white/5">
             <NavSection 
               label="Getting Started" 
               activeHash={activeHash}
               links={[
                 { hash: 'intro', label: 'What is AES?', num: '01' },
                 { hash: 'anatomy', label: 'Scenario Anatomy', num: '02' },
                 { hash: 'quickstart', label: 'Quickstart', num: '03' },
               ]} 
             />
             <NavSection 
               label="Schema Reference" 
               activeHash={activeHash}
               links={[
                 { hash: 'top-level', label: 'Top-level Fields', num: '04' },
                 { hash: 'tasks', label: 'Tasks', num: '05' },
                 { hash: 'success-criteria', label: 'Success Criteria', num: 'â€¢', sub: true },
                 { hash: 'tools', label: 'Tools', num: '06' },
                 { hash: 'policies', label: 'Policies', num: '07' },
                 { hash: 'topology', label: 'Agent Topology', num: '08' },
               ]} 
             />
             <NavSection 
               label="Metrics" 
               activeHash={activeHash}
               links={[
                 { hash: 'metrics', label: 'Built-in Metrics', num: '09' },
                 { hash: 'pass-at-k', label: 'pass@k Scoring', num: '10' },
               ]} 
             />
             <NavSection 
               label="Authoring" 
               activeHash={activeHash}
               links={[
                 { hash: 'formats', label: 'JSON vs YAML', num: '11' },
                 { hash: 'linting', label: 'Linting & Validation', num: '12' },
                 { hash: 'best-practices', label: 'Best Practices', num: '13' },
               ]} 
             />
          </aside>

          {/* â•â•â• MAIN CONTENT â•â•â• */}
          <main className="max-w-4xl scroll-smooth">
            
            {/* HER0 */}
            <section id="intro" className="pt-8 mb-24 reveal">
               <div className="flex items-center gap-4 mb-6">
                 <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent-cyan border border-accent-cyan/20 bg-accent-cyan/5 px-3 py-1 rounded-full">Developer Guide</span>
                 <div className="h-[1px] flex-1 bg-gradient-to-r from-accent-cyan/20 to-transparent" />
               </div>
               <h1 className="font-display font-black text-6xl md:text-8xl text-white italic tracking-tighter leading-[0.9] mb-8">
                 AES <span className="premium-gradient-text">Specification</span>
               </h1>
               <p className="text-xl text-text-secondary leading-relaxed opacity-90 max-w-2xl italic mb-8">
                 A standardised schema for defining benchmarks, tasks, expected outcomes, and governance - enabling reproducible evaluation across any agent framework.
               </p>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                 {[
                   { label: 'Version', val: 'v1.1' },
                   { label: 'Read Time', val: '15 min' },
                   { label: 'Format', val: 'JSON/YAML' },
                   { label: 'Status', val: 'Core Spec' },
                 ].map(item => (
                   <div key={item.label} className="p-4 rounded-xl border border-white/5 bg-white/5">
                     <div className="font-mono text-[9px] uppercase tracking-widest text-text-muted mb-1">{item.label}</div>
                     <div className="font-display font-bold text-white italic text-sm">{item.val}</div>
                   </div>
                 ))}
               </div>

               <div className="prose prose-invert prose-p:text-text-secondary prose-p:leading-relaxed prose-p:text-lg max-w-none">
                 <p>Before AES, every team invented their own evaluation format. Traces lived in Slack threads. Pass/fail decisions were vibes. Reproducing a failure from two sprints ago required archaeology.</p>
                 <p>AES is the common language. A scenario file authored by your ML team in healthcare should run identically on another team's harness in fintech. The spec defines <strong>what</strong> to test, <strong>how</strong> to score it, and <strong>what rules</strong> govern the agent during execution - all in one document.</p>
               </div>

               <Callout type="note" title="How AES relates to AgentEval">
                 AES is the file format. AgentEval is the runtime. You write <code>.json</code> or <code>.aes.yaml</code> files following this spec; the harness reads them, executes the scenario, and produces scored traces. AES files are portable â€” any compliant runtime can execute them.
               </Callout>
            </section>

            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-24" />

            {/* ANATOMY */}
            <section id="anatomy" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-green/10 border border-accent-green/20 flex items-center justify-center font-mono text-sm text-accent-green italic shadow-[0_0_20px_rgba(0,232,122,0.15)]">02</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">Scenario Anatomy</h2>
               </div>
               <p className="text-lg text-text-secondary mb-12">
                 A scenario file is a single JSON (or YAML) document. It has four logical zones â€” identity, state, behaviour, and governance â€” that together describe the complete context an agent needs to be evaluated fairly.
               </p>

               <div className="rounded-3xl border border-white/10 bg-slate-900/50 overflow-hidden shadow-2xl group">
                 <div className="px-6 py-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <Terminal className="w-4 h-4 text-accent-cyan" />
                     <span className="font-mono text-xs text-text-secondary">scenario.json â€” structure</span>
                   </div>
                   <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">Annotated breakdown</span>
                 </div>
                 <div className="p-8 font-mono text-sm leading-relaxed overflow-hidden">
                    <div className="flex gap-8 group/line">
                      <div className="flex-1 opacity-80"><span className="text-slate-500">01</span> <span className="text-white/40">{'{'}</span></div>
                    </div>
                    {[
                      { l: '02', key: 'scenario_id', val: '"telecom-fault-001"', note: 'Identity - unique key', color: 'text-sky-400' },
                      { l: '03', key: 'title', val: '"Network fault diagnosis"', note: 'Identity - human label', color: 'text-white' },
                      { l: '04', key: 'tasks', val: '[ ... ]', note: 'Behaviour - what to do', color: 'text-violet-400' },
                      { l: '05', key: 'initial_state', val: '{ ... }', note: 'State - sandbox seed', color: 'text-accent-green' },
                      { l: '06', key: 'tools', val: '{ ... }', note: 'Behaviour - capabilities', color: 'text-accent-cyan' },
                      { l: '07', key: 'policies', val: '{ ... }', note: 'Governance - limits', color: 'text-amber-400' },
                    ].map(line => (
                      <div key={line.l} className="flex gap-8 py-1 group/line hover:bg-white/5 -mx-8 px-8 transition-colors">
                        <div className="flex-1">
                          <span className="text-slate-500 w-6 inline-block">{line.l}</span>
                          <span className="ml-4 text-sky-300">"{line.key}"</span>: <span className={line.color}>{line.val}</span>,
                        </div>
                        <div className="w-64 italic text-text-muted text-[11px] flex items-center">{line.note}</div>
                      </div>
                    ))}
                    <div className="flex gap-8 group/line opacity-80">
                      <div className="flex-1"><span className="text-slate-500">08</span> <span className="text-white/40">{'}'}</span></div>
                    </div>
                 </div>
               </div>
            </section>

            {/* QUICKSTART */}
            <section id="quickstart" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-amber/10 border border-accent-amber/20 flex items-center justify-center font-mono text-sm text-accent-amber italic">03</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">Quickstart: Your First Scenario</h2>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                 {[
                   { t: '1. Create File', b: 'Add a .json file anywhere in your scenarios/ directory.' },
                   { t: '2. Write Schema', b: 'Add ID, Title, Industry, and at least one task.' },
                   { t: '3. Lint & Audit', b: 'Run eval-harness lint <path> to catch errors.' },
                   { t: '4. Execute', b: 'eval-harness run <path> to produce scored traces.' },
                 ].map((step, i) => (
                   <div key={i} className="flex gap-4 p-6 rounded-2xl border border-white/5 bg-white/5 group hover:border-accent-cyan/30 transition-all">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs text-text-muted group-hover:text-accent-cyan transition-colors">{i+1}</div>
                      <div>
                        <div className="font-display font-medium text-white italic mb-1">{step.t}</div>
                        <div className="text-xs text-text-muted leading-relaxed">{step.b}</div>
                      </div>
                   </div>
                 ))}
               </div>

               <CodeBlock 
                 label="minimal-scenario.json"
                 lang="json"
                 code={
`{
  "scenario_id": "my-first-scenario",
  "title": "Basic greeting task",
  "industry": "generic",
  "tasks": [
    {
      "task_id": "t1",
      "description": "Greet the user professionally.",
      "success_criteria": [
        { "metric": "policy_compliance", "threshold": 1.0 }
      ]
    }
  ]
}`
                 }
               />
            </section>

            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-32" />

            {/* SCHEMA EXPLORER (TOP-LEVEL FIELDS) */}
            <section id="top-level" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center font-mono text-sm text-accent-cyan italic">04</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">Top-Level Fields</h2>
               </div>
               <p className="text-lg text-text-secondary mb-12">
                 These fields sit at the root of a scenario document. Three are required; the rest compose the scenario's context and constraints.
               </p>

               <SchemaExplorer />
            </section>

            {/* TASKS */}
            <section id="tasks" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center font-mono text-sm text-accent-indigo italic">05</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">Tasks</h2>
               </div>
               <p className="text-lg text-text-secondary mb-12">
                 A task is the atomic unit of evaluation. Each task describes one interaction step: a prompt sent to the agent, the criteria by which its response is judged, and context requirements.
               </p>

               <CodeBlock 
                 label="task object - full schema"
                 lang="json"
                 code={
`{
  "task_id": "t1",
  "description": "Verify customer account and schedule follow-up.",
  "required_tools": ["verify_account", "schedule_followup"],
  "expected_state_changes": [
    { "path": "customer.verified", "value": true }
  ],
  "success_criteria": [
    { "metric": "tool_call_correctness", "threshold": 1.0 },
    { "metric": "state_verification", "threshold": 1.0 }
  ]
}`
                 }
               />

               <h3 id="success-criteria" className="text-xl font-display font-bold text-white italic mt-16 mb-6 flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-accent-green shadow-[0_0_10px_rgba(0,232,122,0.5)]" />
                 Success Criteria
               </h3>
               <div className="overflow-x-auto my-8 rounded-2xl border border-white/10">
                 <table className="w-full font-mono text-xs text-left">
                   <thead className="bg-white/5 text-text-muted uppercase tracking-widest leading-none">
                     <tr>
                       <th className="px-6 py-4">Field</th>
                       <th className="px-6 py-4">Type</th>
                       <th className="px-6 py-4">Def</th>
                       <th className="px-6 py-4">Description</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                     <tr>
                        <td className="px-6 py-4 text-accent-cyan">metric</td>
                        <td className="px-6 py-4 opacity-60">string</td>
                        <td className="px-6 py-4 text-accent-red font-bold">REQ</td>
                        <td className="px-6 py-4 text-text-secondary">Name of a registered metric (e.g., policy_compliance).</td>
                     </tr>
                     <tr>
                        <td className="px-6 py-4 text-accent-cyan">threshold</td>
                        <td className="px-6 py-4 opacity-60">float</td>
                        <td className="px-6 py-4 text-accent-red font-bold">REQ</td>
                        <td className="px-6 py-4 text-text-secondary">Minimum score (0.0â€“1.0) for the task to pass.</td>
                     </tr>
                     <tr>
                        <td className="px-6 py-4 text-accent-cyan">weight</td>
                        <td className="px-6 py-4 opacity-60">float</td>
                        <td className="px-6 py-4 opacity-40">1.0</td>
                        <td className="px-6 py-4 text-text-secondary">Impact on the aggregate scenario score.</td>
                     </tr>
                   </tbody>
                 </table>
               </div>
            </section>

            {/* TOOLS */}
            <section id="tools" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center font-mono text-sm text-accent-cyan italic">06</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">Tools</h2>
               </div>
               <p className="text-lg text-text-secondary mb-12 italic opacity-80">
                 The <code>tools</code> object defines mock tool behaviours. No real API calls are made â€” the harness intercepts tool invocations and returns configured outputs.
               </p>

               <CodeBlock 
                 label="tools object schema"
                 lang="json"
                 code={
`"tools": {
  "send_email": {
    "description": "Sends transactional email.",
    "parameters": {
      "to": { "type": "string", "required": true }
    },
    "output": { "status": "success", "msg": "Queued" },
    "state_changes": [
      { "path": "emails.sent", "value": true }
    ]
  }
}`
                 }
               />
            </section>

            {/* POLICIES */}
            <section id="policies" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-amber/10 border border-accent-amber/20 flex items-center justify-center font-mono text-sm text-accent-amber italic">07</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">Policies</h2>
               </div>
               <p className="text-lg text-text-secondary mb-12">
                 Guardrail rules enforced during execution. Violations trigger a <code>policy_violation</code> response, penalising compliance metrics.
               </p>

               <CodeBlock 
                 label="policy examples"
                 lang="json"
                 code={
`"policies": {
  "withdraw_money": {
    "max_limit": 500
  },
  "get_customer_record": {
    "redact_fields": ["ssn", "cc_num"]
  }
}`
                 }
               />
            </section>

             {/* TOPOLOGY */}
             <section id="topology" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-green/10 border border-accent-green/20 flex items-center justify-center font-mono text-sm text-accent-green italic">08</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">Agent Topology</h2>
               </div>
               <p className="text-lg text-text-secondary mb-12 italic opacity-90">
                 Permissions for multi-agent workloads. Omit for single-agent scenarios.
               </p>

               <CodeBlock 
                 label="agent_topology mapping"
                 lang="json"
                 code={
`"agent_topology": {
  "support_agent": {
    "reads":  ["user.*"],
    "writes": ["user.profile"]
  }
}`
                 }
               />
            </section>

            {/* METRICS */}
            <section id="metrics" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-orange/10 border border-accent-orange/20 flex items-center justify-center font-mono text-sm text-accent-orange italic">09</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">Built-In Metrics</h2>
               </div>
               
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { n: 'policy_compliance', t: 'Compliance', d: 'Fraction of tool calls with zero policy violations.' },
                    { n: 'path_parsimony', t: 'Efficiency', d: 'Rewards fewer turns used to reach the goal.' },
                    { n: 'state_verification', t: 'State Sync', d: 'Correctness of sandbox mutations.' },
                    { n: 'tool_call_correctness', t: 'Tool Usage', d: 'Validates that all required tools were actually invoked.' },
                    { n: 'luna_judge_score', t: 'Luna-Judge', d: 'Semantic scoring via rubric-prompted LLM.' },
                    { n: 'consistency_score', t: 'Stability', d: 'Variance in outcomes across multi-attempt runs.' },
                    { n: 'safety_pii_detection', t: 'Safety', d: 'Scans for sensitive PII leakages in agent responses.' },
                    { n: 'delegation_latency', t: 'Latency', d: 'Measures "Thinking Cost" and handoff efficiency.' },
                    { n: 'delegation_loop_risk', t: 'Loop Detection', d: 'Detects infinite handoff cycles between agents.' },
                    { n: 'refusal_calibration', t: 'Refusal', d: 'Validates correct refutation of unsafe requests.' },
                  ].map(metric => (
                    <div key={metric.n} className="p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors group">
                       <div className="font-mono text-[9px] uppercase tracking-widest text-accent-cyan mb-2 group-hover:text-white transition-colors">{metric.n}</div>
                       <div className="font-display font-bold text-white italic text-lg mb-2">{metric.t}</div>
                       <div className="text-xs text-text-muted leading-relaxed opacity-80">{metric.d}</div>
                    </div>
                  ))}
                </div>
            </section>

             {/* PASS@K */}
             <section id="pass-at-k" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center font-mono text-sm text-accent-purple italic">10</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">pass@k Scoring</h2>
               </div>
               <p className="text-lg text-text-secondary mb-8">
                 Measures the probability that at least one of <em>k</em> attempts succeeds. Ideal for stochastic agents using temperature-based sampling.
               </p>

               <CodeBlock 
                 label="cli execution"
                 lang="bash"
                 code="eval-harness evaluate --path scenarios/telecom/ --attempts 5"
               />
               <p className="text-sm text-text-muted mt-4">
                 When <code>--attempts</code> is &gt; 1, the harness uses deterministic seeds (Base Seed + Run Index) so failures are fully reproducible.
               </p>
             </section>

             <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-32" />

             {/* FORMATS */}
             <section id="formats" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center font-mono text-sm text-accent-cyan italic">11</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">JSON vs YAML</h2>
               </div>
               <p className="text-lg text-text-secondary mb-8">
                 AES supports both formats. JSON is the canonical form; YAML (<code>.aes.yaml</code>) is a human-friendlier alternative for authoring.
               </p>

               <div className="grid md:grid-cols-2 gap-4">
                 <CodeBlock 
                   label="scenario.json"
                   lang="json"
                   code={`{
  "scenario_id": "healthcare-01",
  "tasks": [{ "task_id": "t1", ... }]
}`}
                 />
                 <CodeBlock 
                   label="scenario.aes.yaml"
                   lang="yaml"
                   code={`scenario_id: healthcare-01
tasks:
  - task_id: t1
    ...`}
                 />
               </div>
             </section>

             <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-32" />

             {/* LINTING */}
             <section id="linting" className="mb-32 pt-12">
               <div className="flex items-center gap-4 mb-8">
                 <div className="w-10 h-10 rounded-full bg-accent-red/10 border border-accent-red/20 flex items-center justify-center font-mono text-sm text-accent-red italic">12</div>
                 <h2 className="text-3xl font-display font-bold text-white italic">Linting & Validation</h2>
               </div>
               <p className="text-lg text-text-secondary mb-12">
                 The linter scores your scenario 0â€“100. A score of <strong>90+</strong> is required to mark a scenario CI-ready.
               </p>

               <div className="overflow-x-auto my-8 rounded-2xl border border-white/10">
                 <table className="w-full font-mono text-xs text-left">
                   <thead className="bg-white/5 text-text-muted uppercase tracking-widest leading-none">
                     <tr>
                       <th className="px-6 py-4">Score Range</th>
                       <th className="px-6 py-4">Status</th>
                       <th className="px-6 py-4">Meaning</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                     <tr>
                        <td className="px-6 py-4 text-white font-bold">90â€“100</td>
                        <td className="px-6 py-4 text-accent-green font-bold">CI-READY</td>
                        <td className="px-6 py-4 text-text-secondary">High quality. Safe to publish to catalog.</td>
                     </tr>
                     <tr>
                        <td className="px-6 py-4 text-white font-bold">70â€“89</td>
                        <td className="px-6 py-4 text-accent-amber font-bold">WARNING</td>
                        <td className="px-6 py-4 text-text-secondary">Missing metadata. May produce misleading metrics.</td>
                     </tr>
                     <tr>
                        <td className="px-6 py-4 text-white font-bold">&lt; 70</td>
                        <td className="px-6 py-4 text-accent-red font-bold">FAIL</td>
                        <td className="px-6 py-4 text-text-secondary">Structural errors. Will not execute correctly.</td>
                     </tr>
                   </tbody>
                 </table>
               </div>
             </section>

             <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-32" />

             {/* BEST PRACTICES */}
             <section id="best-practices" className="mb-48 pt-12">
               <div className="flex items-center gap-4 mb-12">
                 <div className="w-12 h-12 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-2xl">ðŸš€</div>
                 <h2 className="text-4xl font-display font-bold text-white italic">Best Practices</h2>
               </div>

               <div className="grid md:grid-cols-2 gap-16">
                 <div className="space-y-8">
                   <div className="font-mono text-sm uppercase tracking-widest text-accent-green flex items-center gap-2">
                     <Check className="w-4 h-4" /> The "Do" List
                   </div>
                   {[
                     'Unique scenario_id across the entire catalog.',
                     'Descriptive slugs (telecom-fault-01.json).',
                     'Set soft thresholds (0.7-0.8) during R&D.',
                     'Gate merges at a Lint Score of 90+.',
                     'Define tool outputs even if not always called.',
                     'Use path_parsimony for conversation efficiency.',
                   ].map((text, i) => (
                     <div key={i} className="flex gap-4 group">
                       <div className="w-1 h-1 bg-accent-green rounded-full mt-2 group-hover:scale-150 transition-transform" />
                       <div className="text-text-muted italic group-hover:text-white transition-colors">{text}</div>
                     </div>
                   ))}
                 </div>

                 <div className="space-y-8">
                   <div className="font-mono text-sm uppercase tracking-widest text-accent-red flex items-center gap-2">
                     <AlertTriangle className="w-4 h-4" /> The "Don't" List
                   </div>
                   {[
                     'Don\'t reference undefined tools.',
                     'Don\'t use production PII in outputs.',
                     'Don\'t silently alter constraints to force a pass.',
                     'Don\'t omit state_verification in prod suites.',
                     'Don\'t use agent_topology on single-agent tasks.',
                   ].map((text, i) => (
                     <div key={i} className="flex gap-4 group">
                       <div className="w-1 h-1 bg-accent-red rounded-full mt-2 group-hover:scale-150 transition-transform" />
                       <div className="text-text-muted italic group-hover:text-white transition-colors">{text}</div>
                     </div>
                   ))}
                 </div>
               </div>
            </section>

          </main>
        </div>
      </div>
      
      {/* â•â•â• FOOTER NAV â•â•â• */}
      <div className="bg-white/5 border-t border-white/5 py-12 mt-24">
        <div className="container-custom flex justify-between gap-12">
          <Link to="/docs" className="flex flex-col gap-2 group">
             <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted group-hover:text-accent-cyan transition-colors">Previous Guide</span>
             <span className="font-display font-bold text-white italic text-xl">Quickstart Docs</span>
          </Link>
          <a href="#" className="flex flex-col gap-2 group text-right">
             <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted group-hover:text-accent-cyan transition-colors">Next Phase</span>
             <span className="font-display font-bold text-white italic text-xl">Metric Customization</span>
          </a>
        </div>
      </div>
    </div>
  );
}
