import { motion } from 'framer-motion';
import { Check, Zap, Globe } from 'lucide-react';
import FeatureComparison from '../components/ui/FeatureComparison';

export default function Pricing() {
  const plans = [
    {
      name: 'Community Edition',
      price: '$0',
      period: '',
      desc: 'The open-source foundation for developers and researchers.',
      features: [
        'Evaluation Engine & Hooks',
        'JSON Schemas & AES Foundation',
        '4,600+ Open Benchmark Scenarios',
        'Pass@k Multi-attempt Scoring',
        'Local React Native App',
        'Community Support'
      ],
      icon: Zap,
      color: 'text-accent-blue',
      btn: 'Download OSS Core',
      secondary: true
    },
    {
      name: 'Enterprise Edition',
      price: 'Contact Us',
      period: '',
      desc: 'Audit-grade intelligence and governance for regulated deployments.',
      features: [
        'Adversarial Fuzzing & Red-Teaming',
        'Secure Tool Sandboxing',
        'PII Scanning & Redaction',
        'WORM Audit Logs & Governance',
        'Distributed Ray Infrastructure',
        'SLA & 24/7 Priority Support'
      ],
      icon: Globe,
      color: 'text-accent-green',
      btn: 'Talk to an Expert',
      popular: true
    }
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-bold uppercase tracking-widest mb-6"
          >
             Open Core Model
          </motion.div>
          <h1 className="text-5xl font-bold tracking-tighter mb-6">Built for <span className="text-gradient">Scale & Trust</span></h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            This project follows an Open Core model. Our open-source capabilities provide a robust evaluation foundation, while the Enterprise Edition delivers the visibility and security required for regulated environments.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative p-10 rounded-[2.5rem] border ${
                plan.popular ? 'border-accent-green bg-accent-green/5 shadow-[0_0_80px_rgba(16,185,129,0.05)]' : 'border-white/10 bg-white/5'
              } flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-green text-bg-dark text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                  Recommended for Production
                </div>
              )}
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-4 rounded-2xl bg-white/5 ${plan.color}`}>
                  <plan.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-text-secondary">{plan.desc}</p>
                </div>
              </div>
              <div className="mb-10">
                <span className="text-5xl font-bold tracking-tighter">{plan.price}</span>
                {plan.period && <span className="text-text-secondary ml-2 font-medium">{plan.period}</span>}
              </div>
              <ul className="space-y-5 mb-12 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-4 text-sm font-medium">
                    <Check className={`w-5 h-5 shrink-0 ${plan.popular ? 'text-accent-green' : 'text-accent-blue'}`} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
                plan.popular 
                  ? 'bg-accent-green text-bg-dark hover:scale-[1.02] active:scale-[0.98]' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}>
                {plan.btn}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison */}
        <FeatureComparison />
      </div>
    </div>
  );
}
