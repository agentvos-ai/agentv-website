import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Building2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { requestDemo } from '../../lib/actions';
import { BookDemoSchema, BookDemoData } from '../../lib/definitions';

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookDemoModal({ isOpen, onClose }: BookDemoModalProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState<BookDemoData>({
    name: '',
    email: '',
    company: '',
    focus: 'Production Monitoring & Tracing'
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookDemoData, string>>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);

  const validate = () => {
    const result = BookDemoSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof BookDemoData, string>> = {};
      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0] as keyof BookDemoData] = issue.message;
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);
    
    if (!validate()) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    const result = await requestDemo(formData);
    if (result.success) {
      setStatus('success');
    } else {
      setStatus('error');
      setGeneralError(result.error || 'Failed to request demo.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for field when typing
    if (errors[name as keyof BookDemoData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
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
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute inset-0 bg-bg-darker/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-bg-dark border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            {/* Header Image/Pattern */}
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-r from-accent-blue/20 to-purple-500/20 blur-3xl opacity-50" />
            
            <button 
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onClose();
              }}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-50 cursor-pointer"
            >
              <X className="w-5 h-5 pointer-events-none text-text-muted" />
            </button>

            <div className="p-8 sm:p-12 relative z-10">
              {status === 'success' ? (
                <div className="py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 rounded-full bg-accent-green/20 flex items-center justify-center mx-auto mb-8 border border-accent-green/30"
                  >
                    <CheckCircle2 className="w-10 h-10 text-accent-green" />
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-4">Request Received</h2>
                  <p className="text-text-secondary mb-8">
                    Our team will reach out within 2 hours to coordinate your custom technical demo.
                  </p>
                  <button onClick={onClose} className="btn btn-primary px-8">Close</button>
                </div>
              ) : (
                <>
                  <div className="mb-10">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-accent-blue font-bold mb-4 block">Schedule a Briefing</span>
                    <h2 className="text-4xl font-bold tracking-tighter mb-4">Experience the <span className="text-gradient">Future</span> of Reliability.</h2>
                    <p className="text-text-secondary">Technical deep-dive guided by our core engineering team.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {generalError && (
                      <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold text-center">
                        {generalError}
                      </div>
                    )}
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Full Name</label>
                        <div className="relative">
                           <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                           <input 
                             name="name"
                             type="text" 
                             value={formData.name}
                             onChange={handleChange}
                             placeholder="John Doe" 
                             className={`w-full bg-white/5 border rounded-xl py-3.5 pl-11 pr-4 focus:border-accent-blue outline-none transition-colors ${errors.name ? 'border-red-500/50' : 'border-white/10'}`} 
                           />
                           {errors.name && <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />}
                        </div>
                        {errors.name && <p className="text-[10px] text-red-400 font-bold uppercase px-1">{errors.name}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Work Email</label>
                        <div className="relative">
                           <X className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted rotate-45" />
                           <input 
                             name="email"
                             type="email" 
                             value={formData.email}
                             onChange={handleChange}
                             placeholder="john@company.com" 
                             className={`w-full bg-white/5 border rounded-xl py-3.5 pl-11 pr-4 focus:border-accent-blue outline-none transition-colors ${errors.email ? 'border-red-500/50' : 'border-white/10'}`} 
                           />
                           {errors.email && <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />}
                        </div>
                        {errors.email && <p className="text-[10px] text-red-400 font-bold uppercase px-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Company & Scale</label>
                      <div className="relative">
                         <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                         <input 
                           name="company"
                           type="text" 
                           value={formData.company}
                           onChange={handleChange}
                           placeholder="Organization Name" 
                           className={`w-full bg-white/5 border rounded-xl py-3.5 pl-11 pr-4 focus:border-accent-blue outline-none transition-colors ${errors.company ? 'border-red-500/50' : 'border-white/10'}`} 
                         />
                         {errors.company && <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />}
                      </div>
                      {errors.company && <p className="text-[10px] text-red-400 font-bold uppercase px-1">{errors.company}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Specific Focus</label>
                      <select 
                        name="focus"
                        value={formData.focus}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 focus:border-accent-blue outline-none transition-colors appearance-none text-text-secondary"
                      >
                        <option value="Production Monitoring & Tracing">Production Monitoring & Tracing</option>
                        <option value="Automated Evals & Benchmarking">Automated Evals & Benchmarking</option>
                        <option value="Security & Governance Policies">Security & Governance Policies</option>
                        <option value="Custom Enterprise Integration">Custom Enterprise Integration</option>
                      </select>
                    </div>

                    <div className="pt-4">
                      <motion.button 
                        whileTap={{ scale: 0.98 }}
                        disabled={status === 'loading'}
                        className="w-full btn btn-primary py-4 text-lg bg-accent-blue hover:bg-accent-blue/90 font-bold group"
                      >
                        {status === 'loading' ? 'Encrypting Request...' : (
                          <span className="flex items-center justify-center gap-2">
                            Request Private Demo <Calendar className="w-5 h-5 transition-transform group-hover:scale-110" />
                          </span>
                        )}
                      </motion.button>
                      <p className="text-center mt-6 text-[10px] font-mono text-text-muted uppercase tracking-widest">
                        Available for Engineering and Security Leaders.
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
