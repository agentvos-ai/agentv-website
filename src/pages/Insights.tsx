import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, BarChart3, Users2, ShieldCheck, PieChart } from 'lucide-react';
import LeadCaptureModal from '../components/ui/LeadCaptureModal';

const assets = [
  {
    title: 'The AI Safety Report 2026',
    type: 'White Paper',
    desc: 'Deep analysis of RCE and prompt injection vulnerabilities in production agents.',
    icon: ShieldCheck,
    color: 'text-red-400',
    stats: '42 Pages • 12.4k Downloads',
    downloadPath: '/documents/safety-report-placeholder.pdf'
  },
  {
    title: 'Reliability Gap Case Study',
    type: 'Case Study',
    desc: 'How mismatched expectations lead to catastrophic agent failures in production.',
    icon: FileText,
    color: 'text-accent-indigo',
    stats: 'Focus: Engineering & ROI',
    downloadPath: '/documents/reliability-gap-case-study.pdf'
  },
  {
    title: 'Global Bank Case Study',
    type: 'Case Study',
    desc: 'How a Fortune 500 bank reduced agent hallucinations by 65% in 3 months.',
    icon: PieChart,
    color: 'text-accent-green',
    stats: '8 Pages • ROI Analysis included',
    downloadPath: '/documents/global-bank-placeholder.pdf'
  },
  {
    title: 'Agentic Infrastructure Standard',
    type: 'Industry Spec',
    desc: 'The complete technical specification for AES (Agentic Evaluation Standard).',
    icon: BarChart3,
    color: 'text-accent-blue',
    stats: 'Technical Deep-dive',
    downloadPath: '/documents/aes-spec-placeholder.pdf'
  }
];

export default function Insights() {
  const [activeAsset, setActiveAsset] = useState<{ title: string; type: string; downloadPath?: string } | null>(null);

  const handleDownload = (title: string, type: string, downloadPath?: string) => {
    setActiveAsset({ title, type, downloadPath });
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Users2 className="w-3.5 h-3.5" /> Intelligence Hub
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8 italic">
            Knowledge for <span className="text-gradient">Scale</span>
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Access our library of technical research, industry benchmarks, and clinical case studies to accelerate your agent reliability journey.
          </p>
        </div>

        {/* Lead Gen Assets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {assets.map((asset, i) => (
            <motion.div
              key={asset.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-accent-blue/30 transition-all flex flex-col"
            >
              <div className={`p-4 rounded-2xl bg-white/5 ${asset.color} w-fit mb-8`}>
                <asset.icon className="w-8 h-8" />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-2">{asset.type}</div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-accent-blue transition-colors leading-tight">{asset.title}</h3>
              <p className="text-text-secondary text-sm mb-8 flex-1 leading-relaxed">{asset.desc}</p>
              
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                 <span className="text-[10px] font-mono text-text-muted">{asset.stats}</span>
                 <button 
                   onClick={() => handleDownload(asset.title, asset.type, asset.downloadPath)}
                   className="flex items-center gap-2 text-sm font-bold text-accent-blue transition-all hover:gap-3"
                 >
                   Download <Download className="w-4 h-4" />
                 </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Teaser Highlight */}
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="relative p-12 lg:p-20 rounded-[3rem] border border-white/10 bg-gradient-to-br from-bg-dark to-accent-blue/10 overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-12 text-accent-blue/5">
             <FileText className="w-64 h-64 rotate-12" />
          </div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">
                The Quarterly <br /> <span className="text-accent-blue italic">Reliability Report</span>
              </h2>
              <p className="text-lg text-text-secondary mb-10 leading-relaxed">
                Join our private intelligence briefing for senior engineering leaders. We share data-driven insights gathered from auditing million-dollar agent deployments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                 <button 
                   onClick={() => handleDownload('Quarterly Reliability Report Q1 2026', 'Intelligence Report')}
                   className="btn btn-primary px-8 py-4"
                 >
                   Download Q1 2026 Report
                 </button>
                 <button className="text-sm font-bold border-b border-accent-blue pb-1 h-fit">Explore Methodology</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: 'Latency Drift', val: '+12%', sub: 'Avg across tools' },
                 { label: 'Security Breaches', val: 'Low', sub: 'In AES compliant systems' },
                 { label: 'Token Efficiency', val: '92%', sub: 'With re-optimization' },
                 { label: 'Hofstader Score', val: '0.82', sub: 'Reliability index' },
               ].map((stat) => (
                 <div key={stat.label} className="p-6 rounded-2xl bg-bg-dark/60 border border-white/5">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-4">{stat.label}</div>
                    <div className="text-3xl font-bold text-accent-blue mb-1">{stat.val}</div>
                    <div className="text-[10px] text-text-secondary italic">{stat.sub}</div>
                 </div>
               ))}
            </div>
          </div>
        </motion.div>
      </div>

      <LeadCaptureModal 
        isOpen={!!activeAsset} 
        onClose={() => setActiveAsset(null)} 
        assetTitle={activeAsset?.title || ''} 
        assetType={activeAsset?.type || ''} 
        downloadPath={activeAsset?.downloadPath}
      />
    </div>
  );
}
