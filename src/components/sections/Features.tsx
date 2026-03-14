import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import captureIcon from '../../assets/icons/reliability.png'; // Using available icons as placeholders if exact match not found
import verifyIcon from '../../assets/icons/scalability.png';
import certifyIcon from '../../assets/icons/governance.png';

const Features = () => {
  const cards = [
    {
      id: 'capture',
      title: 'Capture',
      tagline: 'Immutable Flight Recorder',
      description: 'Immutable flight recorder; every tool call, every state change. Capture latent thought processes in high-fidelity execution graphs.',
      icon: captureIcon,
      accent: 'text-accent-indigo',
      metrics: ['Every token traced', 'SHA-256 signing', 'Zero-leak logs']
    },
    {
      id: 'verify',
      title: 'Verify',
      tagline: 'State-Parity Verification',
      description: 'State-parity verification + adversarial stress tests. Standardize evaluation with OOTB adapters for OpenAI, LangGraph, and AutoGen.',
      icon: verifyIcon,
      accent: 'text-accent-blue',
      metrics: ['500+ Scenarios', 'Adversarial Stress', 'Consistency Checks']
    },
    {
      id: 'certify',
      title: 'Certify',
      tagline: 'Audit-Grade Certification',
      description: 'Badge & regulatory audit pack; trusted by procurement. Ready-to-go HIPAA, FINRA, and EU AI Act compliance templates.',
      icon: certifyIcon,
      accent: 'text-accent-purple',
      metrics: ['Audit-ready PDF', 'Regulatory Statements', 'Partner Badges']
    }
  ];

  return (
    <section id="features" className="section-container bg-bg-darker relative overflow-hidden border-y border-white/5">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[radial-gradient(circle_at_100%_50%,rgba(99,102,241,0.05),transparent)] pointer-events-none"></div>
      
      <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">
        <h2 className="text-4xl md:text-5xl font-black mb-6 premium-gradient-text tracking-tighter">Autonomous Verification Suite</h2>
        <p className="text-text-secondary text-lg leading-relaxed">
          The three-stage pipeline for behavioral trust. <br className="hidden md:block" /> From raw execution to regulatory certification.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card flex flex-col group relative"
          >
            <div className="mb-8 relative">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-accent-indigo/40 group-hover:bg-accent-indigo/5 transition-all duration-500 p-3 relative z-10">
                <img src={card.icon} alt={card.title} className="w-full h-full object-contain filter brightness-110" />
              </div>
              {/* Icon Glow */}
              <div className="absolute inset-0 bg-accent-indigo/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className={`absolute -top-3 -right-3 text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-bg-dark border border-white/10 shadow-xl ${card.accent}`}>
                Module 0{index + 1}
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-1">{card.title}</h3>
              <p className={`text-[11px] font-bold uppercase tracking-[0.2em] mb-4 ${card.accent}`}>
                {card.tagline}
              </p>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                {card.description}
              </p>

              <div className="space-y-2 mb-8">
                {card.metrics.map((metric, i) => (
                  <div key={i} className="flex items-center gap-2 text-[10px] text-text-muted font-bold uppercase tracking-wider">
                    <div className="w-1 h-1 rounded-full bg-accent-indigo"></div>
                    {metric}
                  </div>
                ))}
              </div>
            </div>

            <Link 
              to="/docs" 
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${card.accent} hover:text-white transition-colors group-inner`}
            >
              See technical spec <ChevronRight className="w-4 h-4 group-inner-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
