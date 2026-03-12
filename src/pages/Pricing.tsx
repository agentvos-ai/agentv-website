import { motion } from 'framer-motion';
import { Check, Zap, Globe, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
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
              className="relative p-10 rounded-[2.5rem] border border-white/10 bg-white/5 flex flex-col"
            >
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
                    <Check className={`w-5 h-5 shrink-0 ${plan.color}`} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 rounded-2xl font-bold text-lg bg-white/10 hover:bg-white/20 transition-all">
                {plan.btn}
              </button>
            </motion.div>
          ))}

          {/* Enterprise Edition */}
          <div className="glass-card p-10 relative overflow-hidden group hover:border-accent-blue transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/5 blur-3xl rounded-full"></div>
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-4 rounded-2xl bg-white/5 text-accent-green">
                  <Globe className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Enterprise Edition</h3>
                  <p className="text-sm text-text-secondary">Industrial governance & audit-grade intelligence.</p>
                </div>
              </div>
            </div>
            <div className="mb-10">
              <span className="text-5xl font-bold tracking-tighter">Custom</span>
              <div className="text-sm text-accent-blue font-bold mt-2 uppercase tracking-widest">Enterprise Pilots Open</div>
            </div>
            <ul className="space-y-5 mb-12 flex-1">
              {[
                'Certified Evaluation Reports',
                'Private Execution Labs',
                'Enterprise Service Bus Integration',
                'Air-gapped Deployment Options',
                'Automatic PII Redaction',
                'Turn-key Compliance (HIPAA, GDPR)',
                'WORM Audit Logs',
                '24/7 Priority Support'
              ].map((feat) => (
                <li key={feat} className="flex items-center gap-4 text-sm font-medium">
                  <Check className="w-5 h-5 shrink-0 text-accent-blue" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <Link 
              to="/contact" 
              className="btn btn-secondary w-full py-4 font-bold flex items-center justify-center gap-2"
            >
              Request Enterprise Audit <ExternalLink className="w-4 h-4 text-accent-blue" />
            </Link>
          </div>
        </div>

        {/* Early Adopter Program */}
        <div className="mt-24 p-12 rounded-3xl bg-accent-blue/5 border border-accent-blue/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/10 blur-[100px] rounded-full"></div>
          <div className="max-w-3xl relative z-10">
            <h2 className="text-3xl font-bold mb-6">Early Adopter Program</h2>
            <p className="text-lg text-text-secondary mb-10">
              We are inviting 20 teams to join the first leaderboard cohort. Submit your agent, verify its performance, and influence the future of agent evaluation.
            </p>
            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              {[
                { title: 'Priority Support', desc: 'Direct access to the maintainers.' },
                { title: 'Featured Placement', desc: 'Top-tier visibility on the public leaderboard.' },
                { title: 'Influence Design', desc: 'Help shape the evaluation scenarios.' },
                { title: 'Early Access', desc: 'Be the first to run new benchmark packs.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-blue/20 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-accent-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/contact" className="btn btn-primary px-10 py-4 font-bold">
              Apply to the Cohort
            </Link>
          </div>
        </div>

        <FeatureComparison />
      </div>
    </div>
  );
}
