import { motion } from 'framer-motion';

const MetricBar = () => {
  const metrics = [
    { label: 'Scenarios', value: '4,600+' },
    { label: 'GitHub Stars', value: '2.3k' },
    { label: 'Eval Runs', value: '120k' },
    { label: 'Pilots', value: 'Acme Bank, TeleCoX' },
  ];

  return (
    <div className="w-full bg-slate-800/50 backdrop-blur-sm border-y border-white/5 py-3 mt-12">
      <div className="container flex flex-wrap justify-between items-center gap-6">
        {metrics.map((metric, index) => (
          <motion.div 
            key={metric.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-3"
          >
            <span className="text-accent-indigo font-bold text-lg">{metric.value}</span>
            <span className="text-text-muted text-xs uppercase tracking-widest">{metric.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MetricBar;
