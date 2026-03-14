import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { subscribeToNewsletter } from '../../lib/actions';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const result = await subscribeToNewsletter({ email });
    if (result.success) {
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  return (
    <div className="w-full">
      <h4 className="font-bold mb-6 text-xs uppercase tracking-[0.2em] text-white">Newsletter</h4>
      <p className="text-sm text-text-secondary mb-6 leading-relaxed">
        Weekly deep-dives on agentic evaluation and reliability.
      </p>

      <form onSubmit={handleSubmit} className="relative">
        {status === 'success' ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-3 rounded-xl bg-accent-green/10 border border-accent-green/20 flex items-center justify-center gap-2 text-accent-green text-sm font-bold"
          >
            <CheckCircle2 className="w-4 h-4" />
            Subscribed
          </motion.div>
        ) : (
          <div className="flex flex-col gap-2">
            <input
              type="email"
              required
              placeholder="engineer@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full bg-white/5 border rounded-xl px-4 py-3 focus:outline-none transition-colors text-sm text-white placeholder:text-text-muted ${
                status === 'error' ? 'border-red-500/50' : 'border-white/10 focus:border-accent-blue'
              }`}
            />
            {status === 'error' && (
              <p className="text-[10px] text-red-400 font-bold uppercase ml-1">Submission failed. Try again.</p>
            )}
            <button
              disabled={status === 'loading'}
              className="w-full btn btn-primary py-3 bg-accent-blue hover:bg-accent-blue/90 disabled:opacity-50 text-sm"
            >
              {status === 'loading' ? 'Joining...' : (
                <span className="flex items-center justify-center gap-2">
                  Subscribe <Send className="w-3.5 h-3.5" />
                </span>
              )}
            </button>
          </div>
        )}
      </form>
      <p className="mt-3 text-[10px] text-text-muted uppercase tracking-widest font-bold">
        Zero spam. High signal.
      </p>
    </div>
  );
}
