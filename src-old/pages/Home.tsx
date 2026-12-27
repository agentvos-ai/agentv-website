import Hero from '../components/sections/Hero';
import Ticker from '../components/sections/Ticker';
import WhyThisMatters from '../components/sections/ReliabilityGap';
import HowItWorks from '../components/sections/HowItWorks';
import Leaderboard from '../components/sections/Leaderboard';
import Features from '../components/sections/Features';
import Pricing from '../components/sections/Pricing';
import CaseStudy from '../components/sections/CaseStudy';
import ScenarioRunner from '../components/ui/ScenarioRunner';
import { Terminal, Copy, Check, ArrowRight, ShieldAlert, ShieldCheck, Activity } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CLIQuickstart = () => {
  const [copied, setCopied] = useState(false);
  const command = 'pip install agentv && agentv quickstart';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="terminal" className="section-container pt-32 lg:pt-40 bg-bg-dark">
      <div className="container">
        <div className="flex flex-col lg:grid lg:grid-cols-[0.8fr_1.2fr] gap-16 lg:gap-24 items-stretch lg:items-start">
          <div className="relative z-20 pt-12 lg:pt-0 pb-16">
            <div className="inline-block px-4 py-2 mb-6 rounded-full text-[10px] font-black uppercase tracking-widest bg-white/10 text-white border border-white/20">
              Developer Quickstart
            </div>
            <h2 className="text-3xl md:text-6xl font-black mb-6 tracking-tighter leading-tight text-white" style={{ color: '#ffffff' }}>
              Get your first <br /> <span className="text-accent-neon">Trust Score</span>.
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed" style={{ color: '#d1d5db' }}>
              Get your first behavioral trust score in less than 60 seconds. Our zero-touch CLI integrates with your existing CI/CD pipelines.
            </p>
            <div className="flex flex-col gap-6">
              {[
                "Install the open-core harness via pip.",
                "Run \"agentv quickstart\" to initialize.",
                "Get an immutable audit report & behavioral score."
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent-neon/20 border border-accent-neon/40 flex items-center justify-center text-accent-neon text-xs font-black shrink-0">
                    {i + 1}
                  </div>
                  <div className="text-gray-200 text-base font-medium pt-1" style={{ color: '#e5e7eb' }}>
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <div className="glass-card !p-0 !rounded-3xl bg-black/40 overflow-hidden group shadow-2xl">
              <div className="flex items-center justify-between px-8 py-4 bg-white/5 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <Terminal className="w-4 h-4 text-text-muted" />
                  <span className="text-[10px] font-mono text-text-muted tracking-widest uppercase">bash — quickstart.sh</span>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all active:scale-95"
                >
                  {copied ? <Check className="w-4 h-4 text-accent-neon" /> : <Copy className="w-4 h-4 text-text-muted" />}
                </button>
              </div>
              <div className="p-10 font-mono text-sm space-y-4">
                <div className="flex gap-4">
                  <span className="text-accent-indigo opacity-60"># Install</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-accent-neon">$</span>
                  <span className="text-white">pip install agentv</span>
                </div>
                <div className="flex gap-4 mt-8">
                  <span className="text-accent-indigo opacity-60"># Run quickstart</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-accent-neon">$</span>
                  <span className="text-white">agentv quickstart</span>
                </div>
              </div>
            </div>

            <ScenarioRunner />
          </div>
        </div>
      </div>
    </section>
  );
};

const EnterprisePlatformFocus = ({ onRequestDemo }: { onRequestDemo: () => void }) => {
  interface LayerItem {
    layer: string;
    title: string;
    desc: string;
    icon: any;
    color: string;
    bgColor: string;
    badge?: string;
  }

  const layers: LayerItem[] = [
    {
      layer: 'Layer 1',
      title: 'Risk & Compliance Boundaries',
      desc: 'Map external regulations, corporate policies, and legal requirements directly to model/tool permissions and data filters before execution begins.',
      icon: ShieldAlert,
      color: 'text-accent-blue',
      bgColor: 'bg-accent-blue/10 border-accent-blue/20'
    },
    {
      layer: 'Layer 2',
      title: 'Pre-Deploy Safety Stress Testing',
      desc: 'Subject agents to stateful, multi-turn adversarial simulations aligned with NIST AI RMF. Determine if an agent can be trusted to run before signing cryptographically secure Verification Certificates.',
      icon: ShieldCheck,
      color: 'text-accent-purple',
      bgColor: 'bg-accent-purple/10 border-accent-purple/20'
    },
    {
      layer: 'Layer 3',
      title: 'SIEM Observability Integration',
      desc: 'Stream verification certificates, telemetry metrics, and stateful drift logs directly into your existing enterprise SIEM and observability stack in isolated VPCs.',
      icon: Activity,
      color: 'text-accent-green',
      bgColor: 'bg-accent-green/10 border-accent-green/20'
    }
  ];

  return (
    <section className="bg-bg-dark border-t border-white/5 pt-6 pb-8 lg:pt-8 lg:pb-10 px-8 lg:px-12">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-4">
          <div className="inline-block px-4 py-2 mb-4 rounded-full text-[10px] font-black uppercase tracking-widest bg-accent-purple/10 text-accent-purple border border-accent-purple/20">
            Enterprise Confidence Framework
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter premium-gradient-text uppercase italic leading-tight">
            The Three Layers of Agent Confidence
          </h2>
          <p className="text-lg text-text-secondary">
            CIOs, CISOs, and Chief AI Officers require three rigorous validation layers before approving agentic workflows for production. AgentV automates these compliance gates.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch my-8 md:my-12">
          {layers.map((item, i) => (
            <div key={i} className={`glass-card !p-6 md:!p-8 flex flex-col h-full group hover:border-white/10 transition-all duration-500 relative overflow-hidden bg-gradient-to-br from-bg-dark to-white/[0.01] ${item.badge ? 'border-accent-purple/30 shadow-[0_0_30px_rgba(168,85,247,0.05)]' : ''}`}>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">
                      {item.layer}
                    </span>
                    {item.badge && (
                      <span className="bg-accent-purple/20 text-accent-purple text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded border border-accent-purple/30">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-8 border ${item.color} ${item.bgColor}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-accent-blue transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed mt-6">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={onRequestDemo}
            className="btn btn-enterprise px-12 py-6 text-base shadow-lg"
          >
            Request Enterprise Access <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>

        {/* Minimal FOSS Hook callout at the bottom */}
        <div className="mt-6 p-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto backdrop-blur-md">
          <div className="flex items-center gap-4 col-span-2">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-text-muted shrink-0">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-bold text-white">Looking for the Developer Core?</h4>
              <p className="text-xs text-text-muted">Verify agents locally or on single-node setups using AgentV Open Source.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <a
              href="https://github.com/najeed/ai-agent-eval-harness"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-text-secondary hover:text-white transition-colors"
            >
              GitHub Core
            </a>
            <span className="text-white/10">|</span>
            <Link to="/docs" className="text-xs font-bold text-accent-neon hover:underline">
              Read Docs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  const [headline, setHeadline] = useState('Secure, govern, and scale autonomous AI.');
  const navigate = useNavigate();

  useEffect(() => {
    const variant = Math.random() > 0.5 ? 'A' : 'B';
    if (variant === 'B') {
      setHeadline('Unlocking Agentic Value: Move from Vibe-Checks to Production ROI');
    }
    console.log(`[Event: A/B Test] Assigned variant ${variant} to visitor`);
  }, []);

  const trackEvent = (eventName: string, data?: any) => {
    console.log(`[Event Tracking] ${eventName}`, data);
  };

  return (
    <>
      <Hero headline={headline} onCtaClick={(ctaName: string) => trackEvent('Hero CTA Click', { cta: ctaName })} />
      <Ticker />
      <EnterprisePlatformFocus onRequestDemo={() => navigate('/book-demo')} />
      <CLIQuickstart />
      <WhyThisMatters />
      <HowItWorks />
      <Leaderboard />
      <Features />
      <CaseStudy />
      <Pricing />
    </>
  );
};

export default Home;
