import { motion } from 'framer-motion';
import { Users, Heart, Award, MapPin, ExternalLink, ArrowUpRight } from 'lucide-react';

const values = [
  { title: 'Reliability First', desc: 'We Believe that AI is software, and software must be reliable.', icon: Award },
  { title: 'Transparency', desc: 'No black boxes. Everything we build is observable.', icon: Users },
  { title: 'Developer-First', desc: 'We build for the builders. APIs and SDKs are our soul.', icon: Heart },
];

const jobs = [
  { title: 'Senior AI Engineer', location: 'San Francisco / Remote', team: 'Engine' },
  { title: 'Frontend Specialist (React)', location: 'London / Remote', team: 'Product' },
  { title: 'DevRel Engineer', location: 'Remote', team: 'Growth' },
];

export default function Company() {
  return (
    <div className="pt-32 pb-20">
      <div className="container">
        {/* About Section */}
        <div className="max-w-4xl mx-auto mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="version-badge mb-4">Our Mission</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8 italic">
              Empowering the World to Build <span className="text-gradient">Reliable Agents</span>
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed">
              Founded in 2024, AgentEval was born out of a simple frustration: it was too hard to know if an AI agent would actually work in production. We're building the infrastructure layer that makes autonomous systems trustworthy.
            </p>
          </motion.div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((val) => (
              <div key={val.title} className="p-8 rounded-2xl border border-white/10 bg-white/5">
                <val.icon className="w-8 h-8 text-accent-green mb-6" />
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
            <button className="flex items-center gap-2 text-sm font-bold text-accent-blue group">
              View all 12 openings <ExternalLink className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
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
