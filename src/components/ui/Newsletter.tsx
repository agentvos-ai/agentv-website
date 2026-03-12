import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <div className="relative overflow-hidden py-24 bg-bg-dark border-y border-white/5">
      <div className="absolute inset-0 bg-accent-blue/5 blur-[120px] rounded-full -translate-y-1/2"></div>
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
              Stay Ahead of the <span className="text-gradient">Reliability Curve</span>
            </h2>
            <p className="text-xl text-text-secondary mb-10">
              Join 5,000+ engineers receiving our weekly deep-dives on agentic architecture and evaluation.
            </p>

            <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
              {status === 'success' ? (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-4 rounded-2xl bg-accent-green/10 border border-accent-green/20 flex items-center justify-center gap-3 text-accent-green font-bold"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Welcome to the frontier!
                </motion.div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    placeholder="engineer@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-accent-blue transition-colors text-white placeholder:text-text-muted"
                  />
                  <button
                    disabled={status === 'loading'}
                    className="btn btn-primary px-8 py-4 whitespace-nowrap bg-accent-blue hover:bg-accent-blue/90 disabled:opacity-50"
                  >
                    {status === 'loading' ? 'Joining...' : (
                      <span className="flex items-center gap-2">
                        Join Newsletter <Send className="w-4 h-4" />
                      </span>
                    )}
                  </button>
                </div>
              )}
              <p className="mt-4 text-[10px] text-text-muted uppercase tracking-widest font-bold">
                No spam. Only high-signal technical content.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
