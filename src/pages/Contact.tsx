import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Send, CheckCircle2, Globe, AlertCircle } from 'lucide-react';
import { GithubIcon as Github, TwitterIcon as Twitter, LinkedinIcon as Linkedin } from '../lib/BrandIcons';
import { useState } from 'react';
import { submitContactRequest } from '../lib/actions';
import { ContactData, ContactSchema } from '../lib/definitions';

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.006 14.006 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [formData, setFormData] = useState<ContactData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    title: '',
    industry: undefined,
    subject: 'General Inquiry',
    message: ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactData, string>>>({});

  const validate = () => {
    const result = ContactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactData, string>> = {};
      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0] as keyof ContactData] = issue.message;
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!validate()) {
      setStatus('error');
      setErrorMsg('Please correct the highlighted errors.');
      return;
    }

    setStatus('loading');

    try {
      const result = await submitContactRequest(formData);
      if (result.success) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMsg(result.error || 'Failed to send message. Please try again.');
      }
    } catch (error: any) {
      setStatus('error');
      setErrorMsg(error.message || 'An unexpected error occurred. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: ContactData) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left Column: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="version-badge mb-4">Connect</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8 italic">
              Let's build <span className="premium-gradient-text">Reliability</span> together.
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
                  <div className="text-lg font-bold break-all">agentVOS@agentVOS.ai</div>
                </div>
              </div>

              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent-green/50 transition-all shadow-xl">
                  <Globe className="w-6 h-6 text-accent-green" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-text-muted mb-1 italic">Location</div>
                  <div className="text-lg font-bold">San Francisco, CA</div>
                </div>
              </div>

              <div className="flex gap-6 items-center group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-purple-400/50 transition-all shadow-xl">
                  <MessageSquare className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-text-muted mb-1 italic">Support</div>
                  <a
                    href="https://discord.gg/agentv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold hover:text-purple-400 transition-colors"
                  >
                    Join our Discord Community
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-white/5 flex gap-6">
              {[
                { Icon: Github, href: "https://github.com/najeed/ai-agent-eval-harness", color: "hover:text-white" },
                { Icon: Twitter, href: "https://x.com/agentv_os", color: "hover:text-[#1DA1F2]" },
                { Icon: Linkedin, href: "https://linkedin.com/company/agentv-os", color: "hover:text-[#0077b5]" },
                { Icon: DiscordIcon, href: "https://discord.gg/agentv", color: "hover:text-[#5865F2]" }
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-text-muted transition-colors ${item.color}`}
                >
                  <item.Icon className="w-5 h-5" />
                </a>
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
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-accent-blue hover:underline font-bold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">First Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Najeed"
                        className={`w-full bg-white/5 border rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors ${errors.firstName ? 'border-red-500/50' : 'border-white/10'}`}
                      />
                      {errors.firstName && <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />}
                    </div>
                    {errors.firstName && <p className="text-[10px] text-red-400 font-bold uppercase ml-1">{errors.firstName}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Last Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Khan"
                        className={`w-full bg-white/5 border rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors ${errors.lastName ? 'border-red-500/50' : 'border-white/10'}`}
                      />
                      {errors.lastName && <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />}
                    </div>
                    {errors.lastName && <p className="text-[10px] text-red-400 font-bold uppercase ml-1">{errors.lastName}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Work Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={`w-full bg-white/5 border rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors ${errors.email ? 'border-red-500/50' : 'border-white/10'}`}
                    />
                    {errors.email && <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />}
                  </div>
                  {errors.email && <p className="text-[10px] text-red-400 font-bold uppercase ml-1">{errors.email}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Phone (Optional)</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Company (Optional)</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="ACME Corp"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Job Title (Optional)</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="AI Architect"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Industry (Optional)</label>
                    <div className="relative">
                      <select
                        name="industry"
                        value={formData.industry || ''}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors appearance-none text-text-secondary"
                      >
                        <option value="">Select Industry</option>
                        <option value="finance">Finance</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="manufacturing">Manufacturing</option>
                        <option value="telecom">Telecom</option>
                        <option value="government">Government</option>
                        <option value="other">Other</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Subject</label>
                  <div className="relative">
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors appearance-none text-text-secondary"
                    >
                      <option>General Inquiry</option>
                      <option>Enterprise Partnership</option>
                      <option>Technical Support</option>
                      <option>Join the SaaS Beta Waitlist</option>
                      <option>Developer Program</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Message</label>
                  <div className="relative">
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      className={`w-full bg-white/5 border rounded-xl py-4 px-6 focus:border-accent-blue outline-none transition-colors resize-none ${errors.message ? 'border-red-500/50' : 'border-white/10'}`}
                    />
                    {errors.message && <AlertCircle className="absolute right-4 top-4 w-4 h-4 text-red-500" />}
                  </div>
                  {errors.message && <p className="text-[10px] text-red-400 font-bold uppercase ml-1">{errors.message}</p>}
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  disabled={status === 'loading'}
                  className="w-full btn btn-primary py-4 text-lg bg-accent-blue hover:bg-accent-blue/90 font-bold group mt-4 shadow-xl shadow-accent-blue/20"
                >
                  {status === 'loading' ? 'Transmitting...' : (
                    <span className="flex items-center justify-center gap-2">
                      Send Message <Send className="w-5 h-5" />
                    </span>
                  )}
                </motion.button>
                <AnimatePresence>
                  {status === 'error' && errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold mt-4 flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {errorMsg}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
