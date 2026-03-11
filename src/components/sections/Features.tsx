/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Zap, Code, Terminal, ChevronRight } from 'lucide-react';

const Features = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: "Trace Visualization",
      icon: LayoutGrid,
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xl font-bold">Execution Waterfall</h4>
            <span className="text-xs font-mono text-accent-blue">v2.1 Trace Engine</span>
          </div>
          <div className="h-48 flex flex-col gap-3">
            {[ 
              { label: 'Initialization', width: '20%', color: 'bg-accent-blue' },
              { label: 'Agent Query', width: '45%', color: 'bg-accent-purple', delay: '20%' },
              { label: 'Tool Call: Search', width: '15%', color: 'bg-accent-green', delay: '65%' },
              { label: 'Post-Process', width: '10%', color: 'bg-accent-orange', delay: '80%' }
            ].map((bar, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-24 text-[10px] uppercase tracking-tighter text-text-muted">{bar.label}</span>
                <div className="flex-1 h-4 bg-surface-light/20 rounded-full overflow-hidden relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: bar.width }}
                    transition={{ duration: 1, delay: i * 0.2 }}
                    className={`absolute inset-y-0 ${bar.color} opacity-80 rounded-full`}
                    style={{ left: bar.delay || '0' }}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Eval Terminal",
      icon: Terminal,
      content: (
        <div className="bg-bg-darker rounded-lg p-6 font-mono text-[11px] h-64 overflow-hidden border border-glass-border">
          <div className="flex gap-2 mb-4 border-b border-glass-border pb-2">
            <div className="w-4 h-4 rounded-full bg-accent-green/20"></div>
            <span className="text-accent-green">agenteval --aes-validate</span>
          </div>
          <div className="space-y-1">
            <div className="text-text-muted">Analyzing scenario: "multi-turn-refund-policy"...</div>
            <div className="text-accent-blue">READY: Running 15 sub-tasks...</div>
            <div className="flex justify-between">
              <span>Task 01: [PII Guard]</span>
              <span className="text-accent-green">PASSED</span>
            </div>
            <div className="flex justify-between">
              <span>Task 02: [Logic Consistency]</span>
              <span className="text-accent-green">PASSED</span>
            </div>
            <div className="flex justify-between">
              <span>Task 03: [Drift Match]</span>
              <span className="text-accent-orange">RETRYING</span>
            </div>
            <div className="text-text-muted mt-2">Connecting to production logs...</div>
            <div className="text-accent-purple">MATCH: Foundation Model Drift detected (3.2%)</div>
          </div>
        </div>
      )
    },
    {
      title: "Agent Hex Grid",
      icon: Zap,
      content: (
        <div className="grid grid-cols-4 gap-4 py-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-square glass-card flex flex-col items-center justify-center p-2 relative group cursor-pointer hover:border-accent-green transition-colors">
              <Zap className={`w-5 h-5 mb-1 ${i % 3 === 0 ? 'text-accent-green' : i % 5 === 0 ? 'text-accent-orange' : 'text-accent-blue'}`} />
              <span className="text-[10px] text-text-muted">A-{1024 + i}</span>
              {i % 4 === 0 && <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent-green rounded-full shadow-[0_0_8px_rgba(0,255,148,0.5)]"></div>}
            </div>
          ))}
        </div>
      )
    },
    {
      title: "SDK Snippets",
      icon: Code,
      content: (
        <div className="bg-bg-darker rounded-lg p-4 font-mono text-xs border border-glass-border">
          <pre className="text-text-secondary">
            <span className="text-accent-purple">from</span> agenteval <span className="text-accent-purple">import</span> Harness, AES<br/><br/>
            harness = Harness(<br/>
            &nbsp;&nbsp;spec=AES(<span className="text-accent-green">"./banking.yaml"</span>),<br/>
            &nbsp;&nbsp;plugins=[<span className="text-accent-green">"drift-detector"</span>]<br/>
            )<br/><br/>
            <span className="text-accent-orange"># Run evaluation on production traces</span><br/>
            report = harness.evaluate_drift(<br/>
            &nbsp;&nbsp;provider=<span className="text-accent-green">"openai/gpt-4o"</span><br/>
            )<br/><br/>
            print(report.reliability_score)
          </pre>
        </div>
      )
    }
  ];

  return (
    <section className="py-24 bg-bg-dark">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl font-bold mb-6">Built for the <br /><span className="text-accent-blue">Modern Agent Stack</span></h2>
          <p className="text-text-secondary text-lg">
            Engineering trust in autonomous systems requires more than just testing. AgentEval provides the industrial tooling needed to observe, benchmark, and secure your agents.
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
                    Explore Specification <ChevronRight className="w-4 h-4" />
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
