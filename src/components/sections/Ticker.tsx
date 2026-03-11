import React from 'react';
import { Activity, AlertTriangle, CheckCircle, Cpu } from 'lucide-react';

const Ticker = () => {
  const metrics = [
    { icon: Activity, label: "Agent Spans/s", value: "1.2k", color: "text-accent-green" },
    { icon: AlertTriangle, label: "Policy Violations", value: "0", color: "text-accent-orange" },
    { icon: CheckCircle, label: "AES Compliance", value: "100%", color: "text-accent-green" },
    { icon: Cpu, label: "Drift Coverage", value: "94.2%", color: "text-accent-blue" },
    { icon: Activity, label: "Eval Latency", value: "42ms", color: "text-accent-purple" },
  ];

  return (
    <div className="bg-bg-darker border-y border-glass-border py-4 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg-darker to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-darker to-transparent z-10"></div>
      
      <div className="flex animate-ticker whitespace-nowrap">
        {[...metrics, ...metrics].map((item, index) => (
          <div key={index} className="flex items-center gap-3 px-8 border-r border-glass-border last:border-0">
            <item.icon className={`w-4 h-4 ${item.color}`} />
            <span className="text-xs font-mono text-text-muted uppercase tracking-widest">{item.label}</span>
            <span className="text-sm font-bold">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
