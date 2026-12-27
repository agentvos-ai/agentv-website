import { motion } from 'framer-motion';
import { MapPin, Globe, Zap, Users, Code2, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SieveOfTruth from '../components/ui/SieveOfTruth';

const perks = [
  {
    title: 'Remote-First DNA',
    desc: 'Work from anywhere in the world. We optimize for async clarity and deep focus.',
    icon: Globe
  },
  {
    title: 'High-Impact Ownership',
    desc: 'We are a small team of elite engineers. Every commit influences the global standard for AI trust.',
    icon: Zap
  },
  {
    title: 'Open Core Soul',
    desc: 'We believe transparency is the only path to trust. Much of our work is public and community-driven.',
    icon: Code2
  },
  {
    title: 'Competitive Equity',
    desc: 'We want everyone to be an owner. Generous equity packages for early contributors.',
    icon: Users
  }
];

const jobGroups = [
  {
    category: 'Leadership',
    roles: [
      {
        title: 'VP Engineering',
        team: 'Leadership',
        location: 'Remote',
        type: 'Full-time',
        desc: 'Scale an elite engineering organization building the world\'s most reliable evaluation OS.'
      },
      {
        title: 'VP Sales',
        team: 'Leadership',
        location: 'Remote',
        type: 'Full-time',
        desc: 'Build the GTM engine for industrial-grade AI verification across the Fortune 500.'
      }
    ]
  },
  {
    category: 'Engineering & Product',
    roles: [
      {
        title: 'Senior AI Engine Architect',
        team: 'Core Engine',
        location: 'Remote',
        type: 'Full-time',
        desc: 'Scale the eval_runner to handle 100k+ parallel scenarios with forensic parity.'
      },
      {
        title: 'Forensic Telemetry Lead',
        team: 'Infrastructure',
        location: 'Remote',
        type: 'Full-time',
        desc: 'Build the next generation of WORM-compliant trust logging and state-machine tracing.'
      },
      {
        title: 'Security Research Engineer',
        team: 'Red Teaming',
        location: 'Remote',
        type: 'Full-time',
        desc: 'Develop adversarial mutators that can break even the most sophisticated agents.'
      },
      {
        title: 'Technical Product Manager',
        team: 'Product',
        location: 'Remote',
        type: 'Full-time',
        desc: 'Bridge the gap between regulatory frameworks (NIST, AI-100-1) and technical benchmarks.'
      }
    ]
  },
  {
    category: 'Go-to-Market',
    roles: [
      {
        title: 'Account Executive (AE)',
        team: 'Sales',
        location: 'Remote',
        type: 'Full-time',
        desc: 'Drive adoption of the AgentV industrial harness within regulated sectors (Fintech, Health).'
      },
      {
        title: 'Developer Relations Lead',
        team: 'Growth',
        location: 'Remote',
        type: 'Full-time',
        desc: 'Grow the open-source community and make AgentV the default for every AI developer.'
      }
    ]
  }
];

export default function Careers() {
  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden bg-[#08090a]">
      <SieveOfTruth />
      <div className="container relative z-10">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="version-badge mb-4">Join Us</span>
            <h1 className="text-6xl md:text-7xl font-black tracking-tighter mb-8 premium-gradient-text uppercase italic">
              Build the <span className="text-white">Future</span> of <span className="text-accent-blue">Trust</span>
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed mb-12">
              AgentV is the industrial verification OS for the autonomous age. We are looking for mission-driven engineers to help us move AI beyond "vibe checks."
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#openings" className="btn btn-primary px-10 py-4 font-bold">
                View Openings
              </a>
              <Link to="/company" className="btn btn-secondary px-10 py-4 font-bold">
                Our Mission
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Culture Grid */}
        <section className="mb-40">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-accent-blue group-hover:scale-110 transition-transform duration-500">
                  <perk.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-4">{perk.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Visual Break */}
        <section className="mb-40 relative rounded-[3rem] overflow-hidden border border-white/5 bg-bg-darker p-12 md:p-24 shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-blue/5 blur-[150px] rounded-full pointer-events-none"></div>
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter mb-8 italic uppercase">We move fast, but we <br /><span className="text-accent-neon">verify everything</span>.</h2>
              <div className="space-y-6">
                {[
                  '100% Remote-first since Day 1',
                  'Core maintainers of the AES Specification',
                  'Building the world\'s largest agentic failure taxonomy'/*,
                  'Backed by top-tier industrial investors'*/
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <CheckCircle2 className="w-5 h-5 text-accent-neon" />
                    <span className="font-bold text-text-primary/90 tracking-wide">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass-card !p-1 bg-gradient-to-br from-white/10 to-transparent">
                <div className="p-8 bg-black/40 rounded-[1.5rem] font-mono text-xs space-y-4">
                  <div className="text-text-muted"># engineering_philosophy.yaml</div>
                  <div className="flex gap-4">
                    <span className="text-accent-blue">vibe_checks:</span>
                    <span className="text-red-400">false</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-accent-blue">deterministic:</span>
                    <span className="text-accent-neon">true</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-accent-blue">forensic_parity:</span>
                    <span className="text-accent-neon">required</span>
                  </div>
                  <div className="flex gap-4 mt-8">
                    <span className="text-accent-indigo opacity-60 italic">"Trust but verify. Then verify the verification."</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Open Openings */}
        <section id="openings" className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tighter mb-4">Open Positions</h2>
            <p className="text-text-secondary">Help us scale the trust layer for the global economy.</p>
          </div>

          <div className="space-y-24">
            {jobGroups.map((group) => (
              <div key={group.category}>
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-accent-blue mb-10 pl-4 border-l-2 border-accent-blue/30 italic">
                  {group.category}
                </h3>
                <div className="space-y-6">
                  {group.roles.map((job, i) => (
                    <motion.div
                      key={job.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="p-8 rounded-3xl border border-white/10 bg-white/5 hover:border-accent-blue/30 transition-all group cursor-pointer shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-8"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-2 py-0.5 rounded bg-accent-blue/10 text-accent-blue text-[10px] font-black uppercase tracking-widest">{job.team}</span>
                          <span className="text-xs text-text-muted font-medium">{job.type}</span>
                        </div>
                        <h3 className="text-2xl font-bold group-hover:text-accent-blue transition-colors mb-3 tracking-tight">{job.title}</h3>
                        <p className="text-sm text-text-secondary max-w-xl">{job.desc}</p>
                      </div>
                      <div className="flex items-center gap-6 shrink-0">
                        <div className="flex items-center gap-2 text-text-muted">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm font-medium">{job.location}</span>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-accent-blue/10 group-hover:text-accent-blue transition-all">
                          <ArrowUpRight className="w-5 h-5" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 p-12 rounded-3xl border border-dashed border-white/10 text-center">
            <h3 className="text-xl font-bold mb-4">Don't see a role that fits?</h3>
            <p className="text-text-secondary mb-8">We are always looking for exceptional talent. Send us a note at agentVOS@agentVOS.ai</p>
            <Link to="/contact" className="btn btn-secondary px-8 py-3 text-sm">
              General Application
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
