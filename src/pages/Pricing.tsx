import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Info, Zap, Shield, Globe } from 'lucide-react';

export default function Pricing() {
  const [agents, setAgents] = useState(5);
  const [runs, setRuns] = useState(1000);

  const calculatePrice = () => {
    const base = 0;
    const agentCost = agents * 10;
    const runCost = (runs / 1000) * 5;
    return (base + agentCost + runCost).toFixed(2);
  };

  const plans = [
    {
      name: 'Starter',
      price: '$0',
      desc: 'For individual developers',
      features: ['Up to 3 Agents', '1,000 runs/mo', 'Community Support', 'Basic Tracing'],
      icon: Zap,
      color: 'text-accent-blue',
      btn: 'Get Started'
    },
    {
      name: 'Pro',
      price: '$49',
      desc: 'For growing teams',
      features: ['Unlimited Agents', '10,000 runs/mo', 'Priority Support', 'Advanced Evals', 'Governance API'],
      icon: Shield,
      color: 'text-accent-green',
      btn: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      desc: 'For large organizations',
      features: ['SLA Guarantees', 'Dedicated Instance', 'On-prem deployment', 'Custom Adapters', 'White-glove onboarding'],
      icon: Globe,
      color: 'text-purple-400',
      btn: 'Contact Sales'
    }
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-bold tracking-tighter mb-6">Simple, <span className="text-gradient">Scalable</span> Pricing</h1>
          <p className="text-xl text-text-secondary">Choose the plan that fits your agentic ambitions.</p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative p-8 rounded-3xl border ${
                plan.popular ? 'border-accent-green bg-accent-green/5 shadow-[0_0_40px_rgba(16,185,129,0.1)]' : 'border-white/10 bg-white/5'
              } flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent-green text-bg-dark text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div className="flex items-center gap-3 mb-6">
                <plan.icon className={`w-6 h-6 ${plan.color}`} />
                <h3 className="text-2xl font-bold">{plan.name}</h3>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.price !== 'Custom' && <span className="text-text-secondary ml-2">/mo</span>}
              </div>
              <p className="text-sm text-text-secondary mb-8">{plan.desc}</p>
              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-accent-green shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl font-bold transition-all ${
                plan.popular ? 'bg-accent-green text-bg-dark hover:scale-[1.02]' : 'bg-white/10 hover:bg-white/20'
              }`}>
                {plan.btn}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Usage Calculator */}
        <div className="max-w-4xl mx-auto p-12 rounded-3xl border border-white/10 bg-gradient-to-br from-bg-dark/80 to-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-8">
            <Info className="text-accent-blue w-6 h-6" />
            <h2 className="text-3xl font-bold">Usage Calculator</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <label className="text-sm font-bold uppercase tracking-widest text-text-secondary">Total Agents</label>
                  <span className="text-accent-blue font-mono">{agents}</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="50" 
                  value={agents} 
                  onChange={(e) => setAgents(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent-blue"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <label className="text-sm font-bold uppercase tracking-widest text-text-secondary">Monthly Runs</label>
                  <span className="text-accent-green font-mono">{runs.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="50000" 
                  step="100"
                  value={runs} 
                  onChange={(e) => setRuns(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent-green"
                />
              </div>
            </div>

            <div className="text-center p-10 rounded-2xl bg-white/5 border border-white/10 border-dashed">
              <div className="text-xs uppercase tracking-[0.2em] text-text-secondary mb-2 italic">Estimated Monthly</div>
              <div className="text-6xl font-bold mb-4 tracking-tighter">
                <span className="text-accent-blue">$</span>{calculatePrice()}
              </div>
              <p className="text-xs text-text-secondary px-8">Includes all core tracing, evaluation features, and global edge hosting.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
