import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Building2, Briefcase, Mail, CheckCircle2, Download } from 'lucide-react';
import { captureLead } from '../../lib/actions';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  assetTitle: string;
  assetType: string;
  downloadPath?: string;
}

export default function LeadCaptureModal({ isOpen, onClose, assetTitle, assetType, downloadPath }: LeadCaptureModalProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: ''
  });

  const handleDownloadTrigger = () => {
    if (downloadPath) {
      const link = document.createElement('a');
      link.href = downloadPath;
      link.download = downloadPath.split('/').pop() || 'document.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const result = await captureLead({
      ...formData,
      assetTitle,
      assetType
    });
    if (result.success) {
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-darker/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-xl bg-bg-dark border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-r from-accent-green/10 to-accent-blue/10 blur-3xl opacity-50" />
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-[110]"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>

            <div className="p-8 sm:p-10 relative z-10">
              {status === 'success' ? (
                <div className="py-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 rounded-full bg-accent-green/20 flex items-center justify-center mx-auto mb-6 border border-accent-green/30"
                  >
                    <CheckCircle2 className="w-10 h-10 text-accent-green" />
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-4">Access Granted</h2>
                  <p className="text-text-secondary mb-8 leading-relaxed">
                    Thank you, your request for <strong>{assetTitle}</strong> has been processed.{' '}
                    {downloadPath ? 'Click below to download your copy instantly.' : 'A copy has been dispatched to your work email.'}
                  </p>
                  <button 
                    onClick={handleDownloadTrigger} 
                    className="btn btn-primary px-10 py-3.5 flex items-center gap-2 mx-auto transition-transform hover:scale-105 active:scale-95"
                  >
                    {downloadPath ? 'Download Now' : 'Start Reading'} <Download className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-green/10 border border-accent-green/20 text-accent-green text-[10px] font-bold uppercase tracking-widest mb-4">
                      <Download className="w-3 h-3" /> Exclusive {assetType}
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter mb-3 leading-tight">
                      Access the <span className="text-gradient">Intelligence</span>.
                    </h2>
                    <p className="text-text-secondary text-sm">
                      Complete the verification to access <strong>{assetTitle}</strong>.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {status === 'error' && (
                      <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold text-center">
                        Connection error. Please check your network.
                      </div>
                    )}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Full Name</label>
                      <div className="relative group">
                         <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent-green transition-colors" />
                         <input 
                           type="text" 
                           required 
                           value={formData.name}
                           onChange={(e) => setFormData({...formData, name: e.target.value})}
                           placeholder="Enter your name" 
                           className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 focus:border-accent-green/50 focus:bg-white/10 outline-none transition-all" 
                         />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Work Email</label>
                      <div className="relative group">
                         <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent-green transition-colors" />
                         <input 
                           type="email" 
                           required 
                           value={formData.email}
                           onChange={(e) => setFormData({...formData, email: e.target.value})}
                           placeholder="name@company.com" 
                           className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 focus:border-accent-green/50 focus:bg-white/10 outline-none transition-all" 
                         />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Organization</label>
                        <div className="relative group">
                           <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent-green transition-colors" />
                           <input 
                             type="text" 
                             required 
                             value={formData.company}
                             onChange={(e) => setFormData({...formData, company: e.target.value})}
                             placeholder="Company" 
                             className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 focus:border-accent-green/50 focus:bg-white/10 outline-none transition-all" 
                           />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-1">Role</label>
                        <div className="relative group">
                           <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent-green transition-colors" />
                           <input 
                             type="text" 
                             required 
                             value={formData.role}
                             onChange={(e) => setFormData({...formData, role: e.target.value})}
                             placeholder="e.g. CTO" 
                             className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 focus:border-accent-green/50 focus:bg-white/10 outline-none transition-all" 
                           />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button 
                        disabled={status === 'loading'}
                        className="w-full btn btn-primary py-4 text-base bg-accent-green text-bg-dark hover:bg-accent-green/90 font-bold group shadow-lg shadow-accent-green/10"
                      >
                        {status === 'loading' ? (
                          <span className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-bg-dark border-t-transparent rounded-full animate-spin"></div>
                            Sourcing Document...
                          </span>
                        ) : (
                          <span className="flex items-center justify-center gap-2">
                            Secure Instant Access <Download className="w-5 h-5 transition-transform group-hover:translate-y-0.5" />
                          </span>
                        )}
                      </button>
                      <p className="text-center mt-6 text-[9px] font-mono text-text-muted uppercase tracking-[0.2em]">
                        Privacy secured by Visionary Guard v1.1
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
