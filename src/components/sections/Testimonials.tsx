import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "AgentEval transformed our multi-agent orchestration. We finally have deterministic proof of reliability.",
    author: "Elena Soroka",
    role: "VP of AI, FinTech Global",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
  },
  {
    quote: "The Zero-Touch evaluation layer is a game-changer for our compliance-heavy workflows.",
    author: "Marcus Chen",
    role: "Head of Platform, HealthPulse",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
  },
  {
    quote: "Observability for agents was a black box until we integrated AgentEval. Incredible depth.",
    author: "Sarah Jenkins",
    role: "Lead Scientist, RoboLogistics",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-container relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-purple/10 blur-[120px] rounded-full -z-10"></div>
      
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Trusted by AI Visionaries</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Leading enterprises use AgentEval to deploy agentic systems with confidence.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="glass-card flex flex-col h-full"
          >
            <Quote className="w-10 h-10 text-accent-green/20 mb-6" />
            <p className="text-lg italic mb-8 flex-1">"{t.quote}"</p>
            <div className="flex items-center gap-4">
              <img src={t.image} alt={t.author} className="w-12 h-12 rounded-full border border-white/10" />
              <div>
                <div className="font-bold text-white">{t.author}</div>
                <div className="text-sm text-text-muted">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
