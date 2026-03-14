import { motion } from 'framer-motion';
import { AlertCircle, Target, ShieldCheck } from 'lucide-react';

const WhyThisMatters = () => {
  const points = [
    {
      icon: AlertCircle,
      title: "The Problem",
      description: "AI agents are hard to measure. Teams rely on ad-hoc tests, fragile scripts, and internal benchmarks that nobody trusts."
    },
    {
      icon: Target,
      title: "The Vision",
      description: "We believe the AI ecosystem needs an open standard. Our goal is to make agent evaluation transparent, reproducible, and trusted."
    },
    {
      icon: ShieldCheck,
      title: "The Solution",
      description: "A spec-first evaluation framework that provides a reproducible way to measure reliability, safety, and performance."
    }
  ];

  return (
    <section id="why" className="py-24 bg-bg-darker relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-accent-green/5 blur-[160px] rounded-full pointer-events-none"></div>
      
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">AI agents are hard <br /><span className="text-accent-green">to measure.</span></h2>
          <p className="text-xl text-text-secondary leading-relaxed">
            As agents move from demos to production, teams need a reproducible way to answer: "Is our agent actually functioning reliably?"
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {points.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-surface mx-auto flex items-center justify-center mb-8 border border-white/5 group-hover:border-accent-green/30 transition-colors">
                <point.icon className="w-8 h-8 text-accent-green" />
              </div>
              <h3 className="text-xl font-bold mb-4">{point.title}</h3>
              <p className="text-text-muted leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-3xl bg-surface/50 border border-white/5 text-center">
          <p className="text-sm text-text-secondary font-mono italic">
            "We aim to be for AI agents what ImageNet was for computer vision."
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyThisMatters;
