import { motion } from 'framer-motion';
import { Terminal, Box, Shield, Zap, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const sections = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: Zap,
    content: [
      {
        title: 'Quick Installation',
        desc: 'Get up and running in 60 seconds. Our open-core harness is framework-agnostic and weights-agnostic.',
        code: 'pip install ai-agent-eval-harness\neval-harness doctor'
      },
      {
        title: 'Your First Evaluation',
        desc: 'Initialize a project and run a baseline evaluation against standard benchmarks.',
        code: 'eval-harness quickstart'
      }
    ]
  },
  {
    id: 'oss-core',
    title: 'OSS Core Concepts',
    icon: Box,
    content: [
      {
        title: 'Zero-Touch Architecture',
        desc: 'Designed to be framework-agnostic. All industry-specific logic, communication protocols (adapters), and evaluation metrics are implemented as plugins.',
        code: '# Standardized Evaluation Specification (AES)\nversion: 1.1\nscenarios:\n  - id: tool-use-v1\n    protocol: autogen://\n    attempts: 5'
      },
      {
        title: 'Flight Recorder',
        desc: 'Every evaluation emits an append-only, deterministic log (run.jsonl). This serves as the "source of truth" for replaying agent behavior without re-running models.',
        code: '{"event": "TOOL_CALL", "tool": "search", "params": {...}}\n{"event": "JUDGE_EVAL", "score": 0.9}'
      },
      {
        title: 'Plugin Lifecycle',
        desc: 'Hook into any stage of the evaluation loop: before_evaluation, on_tool_request, on_turn_end, and more.',
        code: 'class MyPlugin(BaseEvalPlugin):\n    def on_tool_request(self, context, tool, args):\n        # Intercept and block sensitive tools\n        return tool != "delete_db"'
      }
    ]
  },
  {
    id: 'enterprise',
    title: 'Enterprise Edition',
    icon: Shield,
    content: [
      {
        title: 'Security Moat',
        desc: 'Hardened OS features for high-stakes environments. PII scanning prevents data leaks, while sandboxing prevents prompt-injection from reaching sensitive tools.',
        code: '# Enable Enterprise Guardrails\n# In your config.yaml:\nhardened_sandbox: true'
      },
      {
        title: 'Governance & Audit',
        desc: 'WORM (Write Once Read Many) logs ensure immutable history for legal compliance. Trajectory signing provides cryptographic proof that results haven\'t been tampered with.',
        code: '✓ Trajectory Signed: SHA-256 [a1b2...]\n✓ WORM Persistence: S3://audit-vault'
      },
      {
        title: 'Compliance Packs',
        desc: 'Turn-key regulatory rubrics that map agent behavior directly to HIPAA, FINRA, or GDPR requirements.',
        code: 'eval-harness evaluate --path enterprise/packs/hipaa.json'
      }
    ]
  },
  {
    id: 'cli-ref',
    title: 'CLI Reference',
    icon: Terminal,
    content: [
      {
        title: 'Primary Commands',
        desc: 'A unified interface for local and remote orchestration.',
        code: 'eval-harness evaluate --attempts 3  # Multi-attempt benchmark\neval-harness explain --run-id 09    # Heuristic diagnostics\neval-harness console                # Launch visual suite'
      }
    ]
  }
];

export default function Docs() {
  const [activeSection, setActiveSection] = useState('getting-started');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <div className="sticky top-32 space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-6 pl-4 italic">Documentation</div>
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeSection === section.id 
                      ? 'bg-accent-blue/10 text-accent-blue font-bold border border-accent-blue/20' 
                      : 'text-text-secondary hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <section.icon className="w-4 h-4" />
                  <span className="text-sm">{section.title}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 max-w-4xl">
            {sections.find(s => s.id === activeSection)?.content.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="mb-16 last:mb-0"
              >
                <h2 className="text-3xl font-bold mb-4 tracking-tight">{item.title}</h2>
                <p className="text-lg text-text-secondary leading-relaxed mb-8">
                  {item.desc}
                </p>
                {item.code ? (
                  <div className="relative group">
                    <div className="absolute -inset-px bg-gradient-to-r from-accent-blue/50 to-purple-500/50 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity blur-lg"></div>
                    <div className="relative">
                      <div className="absolute top-4 right-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-2 h-2 rounded-full bg-red-500/20"></div>
                        <div className="w-2 h-2 rounded-full bg-yellow-500/20"></div>
                        <div className="w-2 h-2 rounded-full bg-green-500/20"></div>
                      </div>
                      <pre className="p-8 rounded-2xl border border-white/5 bg-bg-darker/50 backdrop-blur-sm font-mono text-sm overflow-x-auto ring-1 ring-white/5 group-hover:ring-accent-blue/30 transition-all">
                        <code className="text-accent-blue/90">{item.code}</code>
                      </pre>
                    </div>
                  </div>
                ) : null}
                  <div className="mt-8 flex items-center justify-between">
                    <a 
                      href="https://github.com/najeed/ai-agent-eval-harness/tree/main/docs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-bold uppercase tracking-widest text-accent-blue/60 flex items-center gap-2 hover:text-accent-blue transition-colors group"
                    >
                      Reference Core API 
                      <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                    <div className="h-px flex-1 mx-8 bg-gradient-to-r from-white/5 to-transparent"></div>
                  </div>
              </motion.div>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
