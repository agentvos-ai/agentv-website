import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Zap, Terminal, ChevronRight, CheckCircle } from 'lucide-react';

const Features = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: "Run evaluations locally",
      icon: Terminal,
      content: (
        <div className="bg-bg-darker rounded-lg p-6 font-mono text-[11px] h-64 overflow-hidden border border-glass-border">
          <div className="flex gap-2 mb-4 border-b border-glass-border pb-2">
            <div className="w-4 h-4 rounded-full bg-accent-green/20"></div>
            <span className="text-accent-green">pip install ai-agent-eval-harness</span>
          </div>
          <div className="space-y-1">
            <div className="text-accent-blue">eval-harness quickstart</div>
            <div className="text-text-muted mt-2">Initializing environment...</div>
            <div className="text-text-muted">Analyzing 150 scenarios in `loan-pack`...</div>
            <div className="text-accent-blue">READY: Running Pass@5 Score Engine...</div>
            <div className="flex justify-between">
              <span>Metric: [Tool Correctness]</span>
              <span className="text-accent-green">94.2%</span>
            </div>
            <div className="text-text-muted mt-2">Run your first evaluation in minutes.</div>
          </div>
        </div>
      )
    },
    {
      title: "Inspect agent behavior",
      icon: LayoutGrid,
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl font-bold">Visual Debugger</h4>
            <span className="text-xs font-mono text-accent-blue">Replay executions</span>
          </div>
          <div className="h-48 flex flex-col gap-3">
            {[ 
              { label: 'Turn 1: Tool Req', width: '20%', color: 'bg-accent-blue' },
              { label: 'Turn 2: Logic Check', width: '45%', color: 'bg-accent-purple', delay: '20%' },
              { label: 'Turn 4: Success', width: '15%', color: 'bg-accent-green', delay: '65%' }
            ].map((bar, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-24 text-[10px] uppercase tracking-tighter text-text-muted">{bar.label}</span>
                <div className="flex-1 h-4 bg-surface-light/20 rounded-full overflow-hidden relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: bar.width }}
                    className={`absolute inset-y-0 ${bar.color} opacity-80 rounded-full`}
                    style={{ left: bar.delay || '0' }}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-muted">Inspect tool calls, analyze failures, and optimize reasoning paths.</p>
        </div>
      )
    },
    {
      title: "Generate audit reports",
      icon: Zap,
      content: (
        <div className="grid grid-cols-4 gap-4 py-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square glass-card flex flex-col items-center justify-center p-2 relative group border-accent-blue/30">
              <CheckCircle className={`w-5 h-5 mb-1 text-accent-green`} />
              <span className="text-[10px] text-text-muted">SCN-{100 + i}</span>
            </div>
          ))}
          <div className="col-span-4 mt-4 p-4 rounded-xl bg-accent-blue/5 border border-accent-blue/10">
            <div className="text-xs font-mono">Exporting audit-ready report with detailed traces...</div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="py-24 bg-bg-dark">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl font-bold mb-6 uppercase tracking-tight">What <br /><span className="text-accent-blue text-gradient">Developers Get</span></h2>
          <p className="text-text-secondary text-lg">
            A reproducible, auditable evaluation stack for agent systems. Open standard, locally verifiable.
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div className="space-y-2">
            {tabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                  activeTab === i 
                    ? 'bg-surface border border-glass-border text-white' 
                    : 'text-text-muted hover:text-text-secondary hover:bg-surface/30'
                }`}
              >
                <div className={`p-2 rounded-lg ${activeTab === i ? 'bg-accent-blue/20 text-accent-blue' : 'bg-surface-light/20 text-text-muted'}`}>
                  <tab.icon className="w-5 h-5" />
                </div>
                <span className="font-semibold">{tab.title}</span>
              </button>
            ))}
          </div>

          <div className="glass-card min-h-[400px] p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/5 blur-3xl rounded-full"></div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {tabs[activeTab].content}
                
                <div className="mt-8 pt-8 border-t border-glass-border flex items-center justify-between">
                  <div className="flex gap-4">
                    <div className="text-center">
                      <div className="text-[10px] text-text-muted uppercase mb-1">Status</div>
                      <div className="text-accent-green font-bold text-sm">Active</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[10px] text-text-muted uppercase mb-1">Version</div>
                      <div className="text-accent-blue font-bold text-sm">v2.1</div>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-sm font-bold text-accent-blue hover:text-white transition-colors">
                    View Technical Spec <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
