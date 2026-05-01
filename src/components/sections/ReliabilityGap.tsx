import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle } from 'lucide-react';

const WhyThisMatters = () => {
  return (
    <section id="why" className="section-container">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="version-badge mb-8 !text-accent-blue !bg-accent-blue/5 border-accent-blue/20">The Reliability Gap</div>
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-[1.1] premium-gradient-text">
            Stop guessing. <br />
            Start <span className="text-accent-blue">Verifying</span>.
          </h2>
          <p className="text-xl text-text-secondary mb-12 leading-relaxed">
            Legacy guardrails are reactive and fragile. AgentV is a proactive verification OS that identifies architectural failures before they reach production.
          </p>

          <div className="space-y-8">
            {[
              { 
                title: "Reactive Guardrails", 
                desc: "Post-hoc filters that often fail to catch latent reasoning errors.",
                icon: AlertCircle,
                color: "text-red-400"
              },
              { 
                title: "Proactive Verification", 
                desc: "Industrial-grade testing that ensures behavioral trust from Day 1.",
                icon: CheckCircle,
                color: "text-accent-neon"
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <item.icon className={`w-8 h-8 shrink-0 ${item.color}`} />
                <div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-text-muted text-base leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative"
        >
          <div className="glass-card !p-12 relative z-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/10 blur-[100px] rounded-full"></div>
            <h3 className="text-3xl font-black mb-10 tracking-tight">The "Safety Floor"</h3>
            <div className="space-y-8">
              <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  transition={{ duration: 2, delay: 0.5 }}
                  className="h-full bg-accent-blue shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                ></motion.div>
              </div>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2">Trust Score</div>
                  <div className="text-4xl font-black text-accent-blue">0.98</div>
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-text-muted mb-2">Compliance</div>
                  <div className="text-4xl font-black text-accent-neon">PASS</div>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-purple/20 blur-[80px] rounded-full"></div>
        </motion.div>
      </div>
    </div>
  </section>
  );
};

export default WhyThisMatters;
