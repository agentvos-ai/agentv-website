import { motion } from 'framer-motion';
import leaderboardData from '../../data/leaderboard.json';

const FailureHeatmap = () => {
  const failures = leaderboardData.failures;
  const models = ['gpt4', 'claude', 'gemini'];
  const modelLabels = ['GPT-4', 'Claude', 'Gemini'];

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-1"></div>
        {modelLabels.map((label) => (
          <div key={label} className="text-[10px] font-black uppercase tracking-[0.2em] text-center text-text-muted">
            {label}
          </div>
        ))}
      </div>

      {failures.map((failure, i) => (
        <div key={failure.type} className="grid grid-cols-4 gap-4 items-center">
          <div className="col-span-1 border-r border-white/5 pr-4">
            <span className="text-xs font-bold text-white uppercase tracking-wider">{failure.type}</span>
          </div>
          
          {models.map((model) => {
            // @ts-ignore
            const val = failure[model];
            const intensity = val * 15; // Scaling for visual depth
            
            return (
              <div key={model} className="relative group">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="h-12 rounded-xl border border-white/5 flex items-center justify-center font-mono text-xs overflow-hidden relative"
                  style={{ 
                    backgroundColor: `rgba(239, 68, 68, ${intensity})`,
                    borderColor: intensity > 0.5 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(255, 255, 255, 0.05)'
                  }}
                >
                  <span className={intensity > 0.5 ? 'text-white font-black' : 'text-text-muted'}>
                    {(val * 100).toFixed(1)}%
                  </span>
                  
                  {/* Hover detail */}
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                </motion.div>
              </div>
            );
          })}
        </div>
      ))}

      <div className="pt-8 border-t border-white/5 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-text-muted">
        <span>Low Failure Rate</span>
        <div className="flex gap-1">
          {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map(v => (
             <div key={v} className="w-4 h-2 rounded-sm" style={{ backgroundColor: `rgba(239, 68, 68, ${v})` }}></div>
          ))}
        </div>
        <span>High Failure Rate</span>
      </div>
    </div>
  );
};

export default FailureHeatmap;
