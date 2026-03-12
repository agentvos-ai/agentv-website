import { motion } from 'framer-motion';
import { Book, Code, Terminal, Cpu, Search, ChevronRight } from 'lucide-react';

const sidebarItems = [
  { group: 'Getting Started', items: ['Introduction', 'Installation', 'Quickstart', 'Architecture'] },
  { group: 'Core Concepts', items: ['Agent Tracing', 'Evaluation Hooks', 'Governance Policies'] },
  { group: 'SDK Reference', items: ['Python SDK', 'Node.js SDK', 'CLI Reference'] },
  { group: 'Guides', items: ['Testing in CI/CD', 'Security Hardening', 'Custom Adapters'] },
];

export default function Docs() {
  return (
    <div className="pt-24 min-h-screen">
      <div className="container flex gap-12">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 h-[calc(100vh-6rem)] overflow-y-auto sticky top-24 pr-4">
          <div className="space-y-8 py-4">
            {sidebarItems.map((group) => (
              <div key={group.group}>
                <h4 className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-4">{group.group}</h4>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <a href="#" className="text-sm text-text-primary/60 hover:text-accent-green transition-colors flex items-center justify-between group">
                        {item}
                        <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 py-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-accent-green mb-6">
              <Book className="w-4 h-4" />
              <span className="text-xs font-bold tracking-widest uppercase">Documentation</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">Introduction to <span className="text-gradient">AgentEval</span></h1>
            
            <p className="text-xl text-text-secondary mb-10 leading-relaxed">
              AgentEval is the developer-first platform for evaluating and monitoring AI agents. This documentation serves as your comprehensive guide to integrating robust evaluation into your agentic workflows.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-accent-green/30 transition-colors cursor-pointer group">
                <Terminal className="w-8 h-8 text-accent-green mb-4" />
                <h3 className="text-xl font-bold mb-2">Quickstart</h3>
                <p className="text-sm text-text-secondary leading-relaxed">Get your first agent evaluated in under 5 minutes using our CLI tool.</p>
              </div>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-accent-green/30 transition-colors cursor-pointer group">
                <Code className="w-8 h-8 text-accent-green mb-4" />
                <h3 className="text-xl font-bold mb-2">SDK Reference</h3>
                <p className="text-sm text-text-secondary leading-relaxed">Deep dive into our Python and Node.js SDKs for native integration.</p>
              </div>
            </div>

            <section className="prose prose-invert max-w-none">
              <h2 className="text-3xl font-bold mb-6">Installation</h2>
              <div className="relative mb-8 group">
                <div className="absolute inset-0 bg-accent-green/5 blur-xl rounded-xl"></div>
                <div className="relative p-6 rounded-xl border border-white/10 bg-bg-dark font-mono text-sm overflow-x-auto">
                  <span className="text-text-secondary">$</span> <span className="text-accent-green">npm install</span> @agenteval/core
                </div>
              </div>

              <h2 className="text-3xl font-bold mb-6">Core Philosophy</h2>
              <p className="text-text-secondary mb-6 leading-relaxed">
                We believe that agents should be treated as software components. This means they require:
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  { icon: Cpu, title: 'Stateful Observability', desc: 'Tracking transitions, not just outputs.' },
                  { icon: Search, title: 'Evaluated Confidence', desc: 'Metrics that drive production decisions.' },
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="p-2 rounded-lg bg-accent-green/10 text-accent-green shrink-0 h-fit">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-sm text-text-secondary">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
