import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send, CheckCircle2, Globe, Linkedin, Twitter, Github } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left Column: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="version-badge mb-4">Connect</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8 italic">
              Let's build <span className="text-gradient">Reliability</span> together.
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed mb-12">
              Whether you're an enterprise looking for high-scale monitoring or an engineer exploring our open-core harness, we're here to help.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent-blue/50 transition-all shadow-xl">
                   <Mail className="w-6 h-6 text-accent-blue" />
                </div>
                <div>
                   <div className="text-xs font-bold uppercase tracking-widest text-text-muted mb-1 italic">Email</div>
                   <div className="text-lg font-bold">hello@agenteval.ai</div>
                </div>
              </div>

              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent-green/50 transition-all shadow-xl">
                   <Globe className="w-6 h-6 text-accent-green" />
                </div>
                <div>
                   <div className="text-xs font-bold uppercase tracking-widest text-text-muted mb-1 italic">Heredia Office</div>
                   <div className="text-lg font-bold">San Francisco, CA</div>
                </div>
              </div>

              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-purple-400/50 transition-all shadow-xl">
                   <MessageSquare className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                   <div className="text-xs font-bold uppercase tracking-widest text-text-muted mb-1 italic">Support</div>
                   <div className="text-lg font-bold">Join our Discord Community</div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-white/5 flex gap-6">
                {[Github, Twitter, Linkedin].map((Icon, i) => (
                  <button key={i} className="text-text-muted hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 sm:p-12 rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-3xl shadow-2xl relative"
          >
            <div className="absolute top-0 right-0 p-12 bg-accent-blue/10 blur-[100px] rounded-full" />
            
            {status === 'success' ? (
              <div className="py-20 text-center relative z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 rounded-full bg-accent-green/20 flex items-center justify-center mx-auto mb-8 border border-accent-green/30"
                >
                  <CheckCircle2 className="w-10 h-10 text-accent-green" />
                </motion.div>
                <h2 className="text-3xl font-bold mb-4">Message Sent!</h2>
                <p className="text-text-secondary">We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">First Name</label>
                    <input type="text" required placeholder="Najeed" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Last Name</label>
                    <input type="text" required placeholder="Naj" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Work Email</label>
                  <input type="email" required placeholder="you@company.com" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Subject</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors appearance-none text-text-secondary">
                    <option>General Inquiry</option>
                    <option>Enterprise Partnership</option>
                    <option>Technical Support</option>
                    <option>Developer Program</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Message</label>
                  <textarea rows={5} required placeholder="Tell us how we can help..." className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors resize-none" />
                </div>

                <button 
                  disabled={status === 'loading'}
                  className="w-full btn btn-primary py-4 text-lg bg-accent-blue hover:bg-accent-blue/90 font-bold group mt-4 shadow-xl shadow-accent-blue/20"
                >
                  {status === 'loading' ? 'Transmitting...' : (
                    <span className="flex items-center justify-center gap-2">
                      Send Message <Send className="w-5 h-5" />
                    </span>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
