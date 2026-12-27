import { TrendingDown, Users, FileText, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CaseStudy = () => {
  const stats = [
    { label: 'Correlation', value: '0.98', sub: 'Human-Judge Parity' },
    { label: 'Audit Speed', value: '12x', sub: 'Faster Verification' },
    { label: 'Reliability', value: '99.9%', sub: 'Forensic Proof' },
  ];

  return (
    <section id="insights" className="section-container bg-bg-darker border-y border-white/5 relative overflow-hidden">
      <div className="container relative z-10">
        {/* Background Decor */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(99,102,241,0.1),transparent)] pointer-events-none"></div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-accent-indigo/10 blur-2xl rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="glass-card bg-bg-card/60 p-10 relative">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-4 rounded-2xl bg-accent-indigo/10 text-accent-indigo shadow-inner">
                <FileText className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-indigo opacity-80">Research Paper</span>
                <h3 className="text-3xl font-black tracking-tight premium-gradient-text">Achieving Production Confidence</h3>
              </div>
            </div>

            <p className="text-text-secondary leading-relaxed mb-8">
              "Moving from 'vibe-check' validation to evidence-driven deployment." We analyzed 5,000+ industrial scenarios to establish the definitive benchmark for agentic trust and forensic replay parity.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-2xl font-bold text-accent-indigo mb-1">{stat.value}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{stat.label}</div>
                  <div className="text-[8px] text-text-muted mt-1 opacity-60">{stat.sub}</div>
                </div>
              ))}
            </div>

            <Link 
              to="/insights"
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-indigo hover:text-white transition-colors group"
            >
              Read the full technical whitepaper <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight">
            Enterprise Trust is <br />
            <span className="premium-gradient-text">Quantifiable.</span>
          </h2>
          <p className="text-text-secondary text-lg">
            Stop guessing if your agents will behave under pressure. AgentV provides the cryptographic proof needed for procurement, compliance, and scale.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <TrendingDown className="w-6 h-6 text-accent-indigo shrink-0" />
              <div>
                 <h4 className="font-bold mb-1">Reduced Operational Risk</h4>
                 <p className="text-sm text-text-muted">Identify edge-case failures in the sandbox, not in the wild.</p>
              </div>
            </div>
            <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <Users className="w-6 h-6 text-accent-indigo shrink-0" />
              <div>
                 <h4 className="font-bold mb-1">Procurement Readiness</h4>
                 <p className="text-sm text-text-muted">Get certified and bypass months of manual security review.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

export default CaseStudy;
