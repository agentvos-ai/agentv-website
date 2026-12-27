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
          <h1 className="text-5xl font-bold tracking-tighter mb-6">Built for <span className="premium-gradient-text">Scale & Trust</span></h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            We offer an Open Core model. Our open-source capabilities provide a robust foundation, while the Enterprise Edition delivers the visibility and security required for regulated environments.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {[
            {
              name: 'FOSS Foundation',
              price: '$0',
              period: 'Apache 2.0',
              desc: 'Our gift to the community. A high-fidelity evaluation OS for developers.',
              features: [
                'Core Eval Engine & Hooks',
                '5,000+ Baseline Scenarios',
                'Pass@k Multi-attempt Scoring',
                'Standard JSONL Workflows',
                'Community Support'
              ],
              icon: Zap,
              color: 'accent-neon',
              btn: 'Install via Pip',
              path: "https://github.com/najeed/ai-agent-eval-harness",
              isExternal: true
            },
            {
              name: 'SaaS Scaler',
              price: 'Connect',
              period: 'VaaS Model',
              desc: 'Verification-as-a-Service for scaling teams and vendors.',
              features: [
                'Public Category Leaderboards',
                'Certified by AgentV Badges',
                'Native Adapters (OpenAI, Gemini, etc.)',
                'Token-optimized VaaS Run',
                'Proof of Performance Reports'
              ],
              icon: Globe,
              color: 'accent-blue',
              btn: 'Get Early Access',
              path: "/contact",
              badge: 'Recommended for Vendors'
            },
            {
              name: 'Enterprise Edition',
              price: 'Custom',
              period: 'High Assurance',
              desc: 'Centralized safety validation and automated compliance evidence for AI development and IT tooling teams.',
              features: [
                'Pre-Deploy Safety Stress Testing',
                'Cryptographic Verification Certificates',
                'SIEM Observability Stack Bridges',
                'GRC Compliance Adapters',
                'SSO & SCIM Provisioning'
              ],
              icon: Shield,
              color: 'accent-purple',
              btn: 'Contact Sales',
              path: "/contact",
              badge: 'For Central AI Development Teams'
            }
          ].map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="glass-card flex flex-col group h-full !overflow-visible mt-8"
            >
              {plan.badge && (
                <div className={`absolute -top-5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest whitespace-nowrap shadow-2xl z-30 text-white ${plan.name === 'SaaS Scaler' ? 'bg-blue-600' : 'bg-purple-600'}`}>
                  {plan.badge}
                </div>
              )}

              <div className="flex items-center gap-6 mb-10">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                  <plan.icon className={`w-8 h-8 text-${plan.color}`} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight">{plan.name}</h3>
                  <div className="text-[10px] font-black uppercase tracking-widest text-text-muted mt-1">{plan.period}</div>
                </div>
              </div>

              <div className="mb-8">
                <span className="text-6xl font-black tracking-tighter premium-gradient-text">{plan.price}</span>
              </div>

              <p className="text-sm text-text-secondary mb-10 leading-relaxed font-medium min-h-[48px]">{plan.desc}</p>

              <ul className="space-y-5 mb-12 flex-1 pt-10 border-t border-white/5">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.15em] text-text-muted group-hover:text-white transition-colors">
                    <Check className="w-4 h-4 shrink-0 text-accent-neon" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {plan.isExternal ? (
                <a
                  href={plan.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary w-full"
                >
                  {plan.btn}
                </a>
              ) : (
                <Link
                  to={plan.path}
                  className="btn btn-primary w-full"
                >
                  {plan.btn}
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        {/* Beta Launch Signup */}
        <div className="mt-24 p-12 rounded-3xl bg-accent-blue/5 border border-accent-blue/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/10 blur-[100px] rounded-full"></div>
          <div className="max-w-3xl relative z-10">
            <h2 className="text-3xl font-bold mb-6">Beta Launch Signup</h2>
            <p className="text-lg text-text-secondary mb-10">
              Join the waitlist for the AgentV SaaS platform. Be the first to access managed leaderboards and industrial-grade verification for your scaling agent fleet.
            </p>
            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              {[
                { title: 'Early Access', desc: 'Be the first to run the SaaS platform.' },
                { title: 'Priority Support', desc: 'Direct access to the core engineering team.' },
                { title: 'Featured Placement', desc: 'Pre-launch visibility for your agent benchmarks.' },
                { title: 'Beta Perks', desc: 'Exclusive pricing for early platform adopters.' }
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
              Join the Waitlist
            </Link>
          </div>
        </div>

        <FeatureComparison />
      </div>
    </div>
  );
}
