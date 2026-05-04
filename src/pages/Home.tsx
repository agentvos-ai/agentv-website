import Hero from '../components/sections/Hero';
import Ticker from '../components/sections/Ticker';
import WhyThisMatters from '../components/sections/ReliabilityGap';
import HowItWorks from '../components/sections/HowItWorks';
import Leaderboard from '../components/sections/Leaderboard';
import Features from '../components/sections/Features';
import Pricing from '../components/sections/Pricing';
import CaseStudy from '../components/sections/CaseStudy';
import ScenarioRunner from '../components/ui/ScenarioRunner';
import { Terminal, Copy, Check } from 'lucide-react';
import { useState, useEffect } from 'react';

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

const Home = () => {
  const [headline, setHeadline] = useState('Verification as Code: Unlock the ROI of Trustworthy AI.');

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
