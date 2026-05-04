import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Video, Users, ChevronRight, Play, CheckCircle2, X, Sparkles } from 'lucide-react';
import PremiumBackground from '../components/ui/PremiumBackground';

const upcomingWebinars = [
  {
    id: 1,
    title: "Scaling Agent Reliability for Enterprise",
    speaker: "Najeed Khan",
    role: "Lead Architect, AgentV",
    date: "March 26, 2026",
    time: "10:00 AM PT",
    description: "Deep dive into the AES framework, trajectory signing, and automated compliance rubrics for production-grade autonomous systems.",
    tags: ["Technical", "Enterprise"]
  }
];

const pastWebinars = [
  {
    id: 2,
    title: "Intro to the AES Specification",
    duration: "45 min",
    views: "1.2k",
    thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=2832&ixlib=rb-4.0.3",
    category: "Getting Started"
  },
  {
    id: 3,
    title: "Luna-Judge vs. Human Evaluators",
    duration: "52 min",
    views: "850",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc462824100?auto=format&fit=crop&q=80&w=2832&ixlib=rb-4.0.3",
    category: "Benchmarks"
  },
  {
    id: 4,
    title: "Adversarial Fuzzing in Fintech",
    duration: "38 min",
    views: "2.1k",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2832&ixlib=rb-4.0.3",
    category: "Case Studies"
  }
];

export default function Webinars() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [email, setEmail] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistered(true);
    setTimeout(() => {
      setIsRegistering(false);
      setRegistered(false);
      setEmail('');
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-32 pb-48 relative overflow-hidden bg-[#08090a]">
      <PremiumBackground opacity={0.3} canvasOpacity={0.5} />

      <div className="container relative z-10">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mb-32"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-accent-blue text-[10px] font-black uppercase tracking-[0.3em] mb-10 shadow-2xl">
            <Video className="w-3.5 h-3.5" /> Live Learning Sessions
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 leading-[0.85] italic uppercase italic-premium">
            Master <span className="text-white">Reliability</span> <br />
            <span className="premium-gradient-text">At Scale.</span>
          </h1>
          <p className="text-xl text-white/40 leading-relaxed max-w-2xl font-medium">
            Join our engineering team and industry pioneers to explore the cutting edge of behavioral evaluation, adversarial testing, and compliance-ready autonomous systems.
          </p>
        </motion.div>

        {/* Featured Upcoming Webinar */}
        <section className="mb-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
              <Calendar className="w-6 h-6 text-accent-indigo" />
              Upcoming Webinar
            </h2>
          </div>

          {upcomingWebinars.map(webinar => (
            <motion.div 
              key={webinar.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card !bg-white/5 !backdrop-blur-[64px] p-1 md:p-14 border-white/10 relative overflow-hidden group shadow-2xl"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                <div className="space-y-8">
                  <div className="flex flex-wrap gap-2">
                    {webinar.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-text-muted uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight italic uppercase">{webinar.title}</h3>
                  <p className="text-lg text-text-secondary leading-relaxed opacity-80">{webinar.description}</p>
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-accent-indigo" />
                      </div>
                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-widest font-bold">Date</p>
                        <p className="text-white font-medium">{webinar.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-accent-indigo" />
                      </div>
                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-widest font-bold">Time</p>
                        <p className="text-white font-medium">{webinar.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 flex items-center justify-center">
                        <Users className="w-6 h-6 text-accent-indigo" />
                      </div>
                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-widest font-bold">Speaker</p>
                        <p className="text-white font-medium">{webinar.speaker}</p>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsRegistering(true)}
                    className="btn btn-primary w-full sm:w-auto mt-4"
                  >
                    Register for Session <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="relative group cursor-pointer hidden lg:block">
                  <div className="aspect-video rounded-3xl overflow-hidden glass border-white/10 relative">
                    <img 
                      src="https://images.unsplash.com/photo-1591115711422-2438f4659ee7?auto=format&fit=crop&q=80&w=2832" 
                      alt="Webinar Preview" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-40 group-hover:opacity-60"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-20 h-20 rounded-full bg-accent-indigo/20 backdrop-blur-xl border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                         <Play className="w-8 h-8 text-white fill-white" />
                       </div>
                    </div>
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-indigo/20 blur-2xl rounded-full" />
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-accent-green/20 blur-2xl rounded-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </section>

        {/* On-Demand Library */}
        <section>
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
              <Video className="w-6 h-6 text-accent-green" />
              On-Demand Library
            </h2>
            <button className="text-sm font-mono text-text-muted hover:text-white transition-colors flex items-center gap-2">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pastWebinars.map((webinar, i) => (
              <motion.div 
                key={webinar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-video rounded-3xl overflow-hidden glass border-white/5 mb-6 relative group-hover:border-white/20 transition-colors">
                  <img 
                    src={webinar.thumbnail} 
                    alt={webinar.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-30 group-hover:opacity-60"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-2xl text-[10px] font-black tracking-widest text-white/80 border border-white/10 uppercase">
                      {webinar.duration}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-2xl flex items-center justify-center group-hover:bg-accent-blue/20 transition-colors">
                      <Play className="w-4 h-4 text-white fill-white" />
                    </div>
                  </div>
                </div>
                <div className="space-y-3 px-2">
                  <span className="text-[10px] font-black text-accent-blue uppercase tracking-[0.3em] italic"># {webinar.category}</span>
                  <h4 className="text-xl font-black tracking-tight group-hover:text-accent-blue transition-colors uppercase italic">{webinar.title}</h4>
                  <div className="flex items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1.5 font-mono"><Users className="w-3 h-3" /> {webinar.views} views</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Registration Modal */}
      <AnimatePresence>
        {isRegistering && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRegistering(false)}
              className="absolute inset-0 bg-bg-dark/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-card p-10 border-white/10 bg-slate-900"
            >
              <button 
                onClick={() => setIsRegistering(false)}
                className="absolute top-6 right-6 text-text-muted hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {!registered ? (
                <>
                  <div className="mb-8 text-center">
                    <div className="w-16 h-16 bg-accent-indigo/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Sparkles className="w-8 h-8 text-accent-indigo" />
                    </div>
                    <h3 className="text-3xl font-bold mb-2 tracking-tighter">Save Your Seat</h3>
                    <p className="text-text-secondary">Join us for the technical deep-dive into the AES Framework.</p>
                  </div>

                  <form onSubmit={handleRegister} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-[0.2em] font-bold text-white/60 ml-1">Work Email</label>
                      <input 
                        required
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="n.khan@enterprise.ai"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-accent-indigo transition-all font-mono text-sm"
                      />
                    </div>
                    <button type="submit" className="btn btn-primary w-full py-5">
                      Register Now
                    </button>
                    <p className="text-[10px] text-center text-text-muted leading-relaxed">
                      By registering, you agree to receive technical updates from AgentV. <br />You can unsubscribe at any time.
                    </p>
                  </form>
                </>
              ) : (
                <div className="py-12 text-center space-y-6">
                  <div className="w-20 h-20 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto text-accent-green mb-8">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h3 className="text-3xl font-bold tracking-tighter">You're In!</h3>
                  <p className="text-text-secondary leading-relaxed">
                    We've sent the calendar invite to <span className="text-white font-mono">{email}</span>. <br />
                    See you at the briefing.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
