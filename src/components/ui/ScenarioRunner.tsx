import { useState, useEffect } from 'react';
import { Play, CheckCircle2, Loader2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const sectors = [
  { id: 'fintech', name: 'Fintech', scenario: 'Loan Processing' },
  { id: 'healthcare', name: 'Healthcare', scenario: 'Patient Triage' },
  { id: 'ecommerce', name: 'E-commerce', scenario: 'Order Routing' },
];

const ScenarioRunner = () => {
  const [selectedSector, setSelectedSector] = useState(sectors[0]);
  const [status, setStatus] = useState<'idle' | 'running' | 'completed'>('idle');
  const [logs, setLogs] = useState<string[]>([]);
  const [score, setScore] = useState<number | null>(null);

  // Reset state when sector changes
  useEffect(() => {
    if (status !== 'running') {
      setStatus('idle');
      setLogs([]);
      setScore(null);
    }
  }, [selectedSector]);
 
  const runSimulation = () => {
    setStatus('running');
    setLogs([]);
    setScore(null);

    const simulationSteps = [
      `Initializing ${selectedSector.name} scenario: ${selectedSector.scenario}...`,
      'Loading CriticAgent configuration...',
      'Injecting adversarial test vectors...',
      'Tracing tool call chain...',
      'Verifying state parity...',
      'Finalizing audit report...'
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < simulationSteps.length) {
        setLogs(prev => [...prev, simulationSteps[step]]);
        step++;
      } else {
        clearInterval(interval);
        setStatus('completed');
        setScore(Math.floor(Math.random() * 15) + 85); // 85-99
      }
    }, 800);
  };

  return (
    <div id="demo-sandbox" className="glass-card bg-bg-card/40 p-0 border-white/5 overflow-hidden scroll-mt-32">
      <div className="p-8 border-b border-white/5 bg-white/2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-2.5 h-2.5 rounded-full bg-accent-indigo shadow-[0_0_15px_rgba(99,102,241,0.5)] animate-pulse"></div>
          <h3 className="text-xl font-black tracking-tight premium-gradient-text">Interactive Scenario Runner</h3>
        </div>
        <div className="flex gap-2">
          {sectors.map(sector => (
            <button
              key={sector.id}
              onClick={() => setSelectedSector(sector)}
              disabled={status === 'running'}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedSector.id === sector.id 
                  ? 'bg-accent-indigo text-white shadow-lg' 
                  : 'bg-white/5 text-text-muted hover:bg-white/10'
              }`}
            >
              {sector.name}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 grid md:grid-cols-2 gap-8 min-h-[300px]">
        {/* Terminal Section */}
        <div className="bg-black/40 rounded-xl p-4 font-mono text-sm border border-white/5 flex flex-col">
          <div className="mb-4 text-text-muted flex items-center justify-between">
            <span>Terminal Trace</span>
            <span className="text-[10px] uppercase tracking-widest">{selectedSector.id}_audit.log</span>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto max-h-[200px] scrollbar-hide">
            {logs.map((log, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-2"
              >
                <span className="text-accent-indigo">❯</span>
                <span className={i === logs.length - 1 && status === 'running' ? 'text-white' : 'text-text-secondary'}>
                  {log}
                </span>
              </motion.div>
            ))}
            {status === 'running' && (
              <div className="flex items-center gap-2 text-text-muted">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>Simulating agent run...</span>
              </div>
            )}
            {status === 'idle' && (
              <div className="text-text-muted italic opacity-50">Select a sector and click "Simulate" to begin.</div>
            )}
          </div>
        </div>

        {/* Results Section */}
        <div className="flex flex-col justify-center items-center text-center">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="space-y-6"
              >
                <div className="w-16 h-16 bg-accent-indigo/10 rounded-full flex items-center justify-center mx-auto">
                  <Play className="w-8 h-8 text-accent-indigo fill-accent-indigo" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Ready to Verify</h4>
                  <p className="text-text-secondary text-sm max-w-[250px] mx-auto">
                    Evaluate your {selectedSector.name} agent against independent industry standards.
                  </p>
                </div>
                <button 
                  onClick={runSimulation}
                  className="btn btn-primary bg-accent-indigo text-white px-8 py-3 w-full"
                >
                  Simulate Runner
                </button>
              </motion.div>
            )}

            {status === 'running' && (
              <motion.div
                key="running"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="relative w-24 h-24 mx-auto">
                  <div className="absolute inset-0 border-4 border-white/5 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-accent-indigo rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-accent-indigo font-bold">
                    ...
                  </div>
                </div>
                <h4 className="text-lg font-bold">Verifying Agent Behavior</h4>
              </motion.div>
            )}

            {status === 'completed' && (
              <motion.div
                key="completed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="relative">
                  <div className="w-32 h-32 bg-accent-indigo/10 rounded-full flex items-center justify-center mx-auto border-2 border-accent-indigo/20">
                    <span className="text-4xl font-black text-accent-indigo">{score}</span>
                  </div>
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-full shadow-lg"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </motion.div>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Audit Successful</h4>
                  <p className="text-text-secondary text-sm">Reliability Score: Extreme Confidence</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={runSimulation}
                    className="btn btn-secondary flex-1 py-2 text-xs"
                  >
                    Run Again
                  </button>
                  <button className="btn btn-primary bg-accent-indigo text-white flex-1 py-2 text-xs group">
                    Get Report <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ScenarioRunner;
