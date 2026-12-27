import { motion } from 'framer-motion';
import { Users, Heart, Award, MapPin, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import RecursiveLattice from '../components/ui/RecursiveLattice';

const values = [
  { title: 'Reliability First', desc: 'AI is software, and software must be reliable. We prioritize deterministic behavior over "vibe checks".', icon: Award },
  { title: 'Transparency', desc: 'Trust is earned through absolute observability. Our Open Core foundation is an architectural commitment to transparency, not a marketing strategy.', icon: Users },
  { title: 'Governance as Code', desc: 'Verification should be part of the CI/CD pipeline. We build tools that enforce safety at the reasoning step.', icon: Heart },
];

const jobs = [
  { title: 'Senior AI Engine Architect', location: 'Remote', team: 'Core' },
  { title: 'Forensic Telemetry Engineer', location: 'Remote', team: 'Infrastructure' },
  { title: 'Developer Relations Lead', location: 'Remote', team: 'Growth' },
];

export default function Company() {
  return (
    <div className="min-h-screen pt-32 pb-48 relative overflow-hidden bg-[#08090a] selection:bg-accent-neon/30">
      <RecursiveLattice />
      
      <div className="container relative z-10">
        {/* About Section */}
        <div className="max-w-4xl mx-auto mb-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <span className="version-badge mb-4">Our Mission</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8 italic">
              To make autonomous software <span className="premium-gradient-text">provably trustworthy</span>.
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto">
              Founded in 2025, AgentV was built to solve the production reliability crisis. We are the independent standard every enterprise requires before autonomous software earns the right to act.
            </p>
          </motion.div>

          {/* Vision */}
          <div className="mb-24 p-12 glass-card border-accent-neon/20 bg-accent-neon/[0.02]">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-neon mb-6">The Long-Term Vision</div>
            <p className="text-2xl md:text-3xl font-display italic text-white leading-relaxed">
              "To be the independent standard every enterprise requires before autonomous software earns the right to act."
            </p>
          </div>

          {/* Leadership */}
          <div className="mb-24">
            <h2 className="text-3xl font-bold mb-12 tracking-tight">Leadership</h2>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-neon to-accent-blue p-1 mb-6">
                <div className="w-full h-full rounded-full bg-bg-dark flex items-center justify-center text-3xl">👨‍💻</div>
              </div>
              <h3 className="text-xl font-bold">Najeed Khan</h3>
              <p className="text-accent-neon font-mono text-xs uppercase tracking-widest mt-1">Founder & Architect</p>
              <p className="text-sm text-text-muted mt-4 max-w-md">
                Building the future of agentic verification. Architect of the AES specification and the AgentV industrial harness.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((val) => (
              <div key={val.title} className="p-8 rounded-2xl border border-white/10 bg-white/5 text-left">
                <val.icon className="w-8 h-8 text-accent-neon mb-6" />
                <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Careers Section */}
        <div id="careers" className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter mb-4">Join the <span className="text-accent-blue">Evaluation Revolution</span></h2>
              <p className="text-text-secondary">We're a small, remote-first team scaling fast. Come build with us.</p>
            </div>
            <Link to="/careers" className="flex items-center gap-2 text-sm font-bold text-accent-blue group">
              View all openings <ExternalLink className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => (
              <motion.div
                key={job.title}
                whileHover={{ x: 10 }}
                className="p-6 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-between group cursor-pointer hover:border-accent-blue/30 transition-all shadow-xl"
              >
                <div>
                  <h3 className="text-xl font-bold group-hover:text-accent-blue transition-colors mb-2">{job.title}</h3>
                  <div className="flex items-center gap-4 text-xs font-medium text-text-secondary">
                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                    <span className="w-1 h-1 rounded-full bg-white/10"></span>
                    <span className="uppercase tracking-widest">{job.team}</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-5 h-5 text-accent-blue" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
