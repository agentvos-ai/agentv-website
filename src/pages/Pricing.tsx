import { motion } from 'framer-motion';
import { Check, Zap, Globe, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import FeatureComparison from '../components/ui/FeatureComparison';

export default function Pricing() {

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
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            {
              name: 'FOSS Foundation',
              price: '$0',
              period: '',
              desc: 'Our gift to the community. A high-fidelity evaluation foundation.',
              features: [
                'Core Eval Engine & Hooks',
                'JSON Schemas & AES Framework',
                '5,000+ Open Benchmark Scenarios',
                'Pass@k Multi-attempt Scoring',
                'Standard JSONL Workflows',
                'Community Support'
              ],
              icon: Zap,
              color: 'accent-green',
              borderClass: 'border-accent-green/30',
              bgClass: 'bg-accent-green/[0.03]',
              badgeBg: 'bg-accent-green',
              shadowClass: 'shadow-[0_0_80px_rgba(0,255,148,0.05)]',
              btn: 'Download OSS Core',
              path: "https://github.com/najeed/ai-agent-eval-harness",
              isExternal: true
            },
            {
              name: 'SaaS Growth',
              price: 'Connect',
              period: '',
              desc: 'Verification-as-a-Service for scaling teams.',
              features: [
                'Public Category Leaderboards',
                'Proof of Performance Badges',
                'Native Adapters (OpenAI, Gemini, Anthropic, Ollama, Grok)',
                'Token-optimized VaaS Run',
                'Priority Support Early Access',
                'Shadow Mode Evaluation'
              ],
              icon: Globe,
              color: 'accent-blue',
              borderClass: 'border-accent-blue/30',
              bgClass: 'bg-accent-blue/[0.03]',
              badgeBg: 'bg-accent-blue',
              shadowClass: 'shadow-[0_0_80px_rgba(56,189,248,0.1)]',
              btn: 'Request Early Access',
              path: "/book-demo",
              badge: 'Recommended for Vendors and Power Users'
            },
            {
              name: 'Enterprise Edition',
              price: 'Custom',
              period: '',
              desc: 'Hardened OS for high-stakes environments.',
              features: [
                'PII Redaction Pods',
                'WORM Audit Logs',
                'Air-gapped Deployment',
                'Regulatory Audit Packs',
                '24/7 Priority Support',
                'Adaptive Sandbox Controls'
              ],
              icon: Shield,
              color: 'accent-purple',
              borderClass: 'border-accent-purple/30',
              bgClass: 'bg-accent-purple/[0.03]',
              badgeBg: 'bg-accent-purple',
              shadowClass: 'shadow-[0_0_80px_rgba(168,85,247,0.15)]',
              btn: 'Request Enterprise Audit',
              path: "/contact",
              isExternal: false,
              badge: 'Recommended for Mission Critical Ops'
            }
          ].map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-10 rounded-[2.5rem] border transition-all hover:-translate-y-2 ${plan.badge ? `${plan.borderClass} ${plan.bgClass} ${plan.shadowClass}` : 'border-white/10 bg-white/5'} flex flex-col group`}
            >
              <div className={`absolute -inset-px rounded-[2.5rem] border border-transparent group-hover:${plan.borderClass} transition-all blur-md`}></div>
              <div className="relative h-full flex flex-col">
              {plan.badge && (
                 <div className={`absolute -top-14 left-1/2 -translate-x-1/2 ${plan.badgeBg} text-white text-[10px] uppercase font-bold px-4 py-1.5 rounded-full tracking-widest shadow-lg z-20 whitespace-nowrap`}>
                   {plan.badge}
                 </div>
              )}
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-4 rounded-2xl bg-white/5 text-${plan.color} group-hover:scale-110 transition-transform`}>
                  <plan.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight">{plan.name}</h3>
                </div>
              </div>
              <div className="mb-10">
                <span className="text-5xl font-extrabold tracking-tighter">{plan.price}</span>
                {plan.period && <span className="text-text-secondary ml-2 font-medium">{plan.period}</span>}
              </div>
              <p className="text-sm text-text-secondary mb-10 leading-relaxed font-medium min-h-[40px]">{plan.desc}</p>
              <ul className="space-y-5 mb-12 flex-1 pt-8 border-t border-white/5">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-wider text-text-muted group-hover:text-white transition-colors">
                    <Check className={`w-4 h-4 shrink-0 text-${plan.color}`} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              {plan.isExternal ? (
                <a 
                  href={plan.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 rounded-2xl font-bold text-base text-center transition-all ${plan.badge ? `bg-${plan.color} text-white` : 'bg-white/5 hover:bg-white/10 border border-white/10'}`}
                >
                  {plan.btn}
                </a>
              ) : (
                <Link 
                  to={plan.path}
                  className={`w-full py-4 rounded-2xl font-bold text-base text-center transition-all ${plan.badge ? `${plan.badgeBg} text-white shadow-xl group-hover:scale-[1.02]` : 'bg-white/5 hover:bg-white/10 border border-white/10'}`}
                >
                  {plan.btn}
                </Link>
              )}
              </div>
            </motion.div>
          ))}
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
