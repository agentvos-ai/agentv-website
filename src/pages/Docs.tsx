import { motion } from 'framer-motion';
import { Terminal, Layers, Shield, Zap, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const sections = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: Zap,
    content: [
      { 
        title: 'Quickstart', 
        desc: 'Get AgentEval running in under 2 minutes.', 
        code: 'npm install -g @agenteval/cli\nagenteval init' 
      },
      { 
        title: 'Core Philosophy', 
        desc: 'Learn about the "Zero-Touch" architecture and Brahma Tracing engine.' 
      },
    ]
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts (OSS)',
    icon: Layers,
    content: [
      { 
        title: 'Brahma Tracing', 
        desc: 'High-fidelity execution graphs for agentic workflows. Brahma captures latent thought processes, tool calls, and state transitions with < 0.1% overhead.' 
      },
      { 
        title: 'Adapter Pattern', 
        desc: 'Universal discovery protocol for LangChain, AutoGPT, and custom frameworks.' 
      },
      {
        title: 'AES Specification',
        desc: 'The Agentic Evaluation Standard for structured reliability metrics.'
      }
    ]
  },
  {
    id: 'enterprise',
    title: 'Enterprise Features',
    icon: Shield,
    content: [
      { 
        title: 'RCM Guardrails', 
        desc: 'Real-time Reliability and Compliance Monitoring. Prevent RCE, injection, and budget drift.' 
      },
      { 
        title: 'Adaptive Sandboxing', 
        desc: 'Dynamically restrict tool capabilities based on session risk scores.' 
      },
      { 
        title: 'Human-in-the-Loop', 
        desc: 'Enterprise approval workflows for sensitive agentic operations.' 
      }
    ]
  },
  {
    id: 'cli-reference',
    title: 'CLI Reference',
    icon: Terminal,
    content: [
      { title: 'agenteval run', desc: 'Execute a benchmark suite against an agent.' },
      { title: 'agenteval attach', desc: 'Attach Zero-Touch monitoring to a running process.' },
      { title: 'agenteval export', desc: 'Generate compliance reports and execution traces.' }
    ]
  }
];

export default function Docs() {
  const [activeSection, setActiveSection] = useState('getting-started');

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
                {item.code && (
                  <div className="relative group">
                    <div className="absolute inset-0 bg-accent-blue/5 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <pre className="relative p-6 rounded-2xl border border-white/10 bg-bg-dark font-mono text-sm text-accent-blue overflow-x-auto">
                      <code>{item.code}</code>
                    </pre>
                  </div>
                )}
                <div className="mt-8 flex items-center gap-4">
                   <button className="text-sm font-bold text-accent-blue flex items-center gap-1 hover:gap-2 transition-all">
                     View Source <ChevronRight className="w-4 h-4" />
                   </button>
                </div>
              </motion.div>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
