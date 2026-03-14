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
  const command = 'pip install agenteval && agenteval run --scenario fintech/loan-processing --agent ./my_agent.py';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="terminal" className="section-container bg-bg-dark border-t border-white/5">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">Developer Quickstart</h2>
          <p className="text-text-secondary text-lg mb-8">
            Get your first behavioral trust score in less than 60 seconds. Our zero-touch CLI integrates with your existing CI/CD pipelines.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-accent-indigo/20 flex items-center justify-center text-accent-indigo text-xs font-bold mt-1">1</div>
              <p className="text-text-secondary">Install the open-core harness via pip.</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-accent-indigo/20 flex items-center justify-center text-accent-indigo text-xs font-bold mt-1">2</div>
              <p className="text-text-secondary">Run any of our 4,600+ industry scenarios.</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-accent-indigo/20 flex items-center justify-center text-accent-indigo text-xs font-bold mt-1">3</div>
              <p className="text-text-secondary">Get an immutable audit report & behavioral score.</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="glass-card bg-black/40 border-white/10 p-6 font-mono text-sm relative group">
            <button 
              onClick={copyToClipboard}
              className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-text-muted" />}
            </button>
            <div className="flex items-center gap-2 mb-4 text-text-muted border-b border-white/5 pb-4">
              <Terminal className="w-4 h-4" />
              <span>bash quickstart.sh</span>
            </div>
            <div className="space-y-2">
              <div className="flex gap-3">
                <span className="text-accent-indigo"># Install</span>
              </div>
              <div className="flex gap-3">
                <span className="text-accent-green">$</span>
                <span className="text-white">pip install agenteval</span>
              </div>
              <div className="flex gap-3 mt-4">
                <span className="text-accent-indigo"># Run evaluation</span>
              </div>
              <div className="flex gap-3">
                <span className="text-accent-green">$</span>
                <span className="text-white">agenteval run --scenario fintech/loan-processing --agent ./my_agent.py</span>
              </div>
            </div>
          </div>
          
          <ScenarioRunner />
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  const [headline, setHeadline] = useState('Verification as Code: Independent audits for autonomous agents');

  useEffect(() => {
    const variant = Math.random() > 0.5 ? 'A' : 'B';
    if (variant === 'B') {
      setHeadline('Independent Audits: Behavioral trust for autonomous agents');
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
