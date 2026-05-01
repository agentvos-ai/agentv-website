import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Download, Share2, ChevronRight, BarChart3, AlertTriangle, Info } from 'lucide-react';
import ModelWarsTable from '../components/ui/ModelWarsTable';
import FailureHeatmap from '../components/ui/FailureHeatmap';
import MethodologyPanel from '../components/ui/MethodologyPanel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

export type RankingTab = 'global' | 'industries' | 'use-cases';

export default function ModelWars() {
  const [activeTab, setActiveTab] = useState<RankingTab>('global');

  return (
    <div className="pt-32 pb-24 min-h-screen bg-bg-dark selection:bg-accent-indigo/30 overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-accent-indigo/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-purple/5 blur-[120px] rounded-full"></div>
      </div>

      {/* Hero Section */}
      <section className="container py-12 relative">
        <div className="max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="version-badge mb-10 !bg-accent-red/10 !text-accent-red border-accent-red/20 animate-pulse-slow">
              <AlertTriangle className="w-3.5 h-3.5 mr-2" /> Live Benchmarking Arena
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9] premium-gradient-text">
              Model Wars: <br />
              Which <span className="text-accent-red italic">Agents</span> Survive?
            </h1>
            
            <p className="text-xl md:text-3xl text-text-secondary leading-relaxed max-w-3xl mb-16 font-medium">
              Independent, multi-dimensional evaluation of the world's leading agentic models. No "vibe checks" - just raw, verifiable performance data.
            </p>
            
            <div className="flex flex-wrap gap-8">
              <button className="btn btn-primary group">
                Join the Wars 
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn btn-secondary gap-3">
                <Download className="w-5 h-5" /> Download Data
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Leaderboard Section */}
      <section className="container mb-40 relative z-10">
        <Tabs defaultValue="global" onValueChange={(v) => setActiveTab(v as RankingTab)} className="w-full">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-16 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-xl"
            >
              <h2 className="text-4xl md:text-6xl font-black mb-6 flex items-center gap-6 tracking-tighter">
                <Trophy className="text-accent-amber w-12 h-12" />
                {activeTab === 'global' ? 'Global Rankings' : activeTab === 'industries' ? 'Industry Performance' : 'Use-Case Efficiency'}
              </h2>
              <p className="text-xl text-text-muted font-medium leading-relaxed">Updated weekly based on 5,000+ industrial scenarios and weighted performance metrics.</p>
            </motion.div>
            
            <TabsList className="bg-white/5 border border-white/10 backdrop-blur-3xl p-1.5 h-auto rounded-2xl">
              <TabsTrigger value="global" className="data-[state=active]:bg-accent-indigo data-[state=active]:text-white px-8 py-3 rounded-xl transition-all font-black uppercase tracking-widest text-[10px]">Global</TabsTrigger>
              <TabsTrigger value="industries" className="data-[state=active]:bg-accent-indigo data-[state=active]:text-white px-8 py-3 rounded-xl transition-all font-black uppercase tracking-widest text-[10px]">Industries</TabsTrigger>
              <TabsTrigger value="use-cases" className="data-[state=active]:bg-accent-indigo data-[state=active]:text-white px-8 py-3 rounded-xl transition-all font-black uppercase tracking-widest text-[10px]">Use-Cases</TabsTrigger>
            </TabsList>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card !p-0 overflow-hidden"
          >
            <TabsContent value="global" className="m-0 focus-visible:ring-0">
              <ModelWarsTable activeTab="global" />
            </TabsContent>
            <TabsContent value="industries" className="m-0 focus-visible:ring-0">
              <ModelWarsTable activeTab="industries" />
            </TabsContent>
            <TabsContent value="use-cases" className="m-0 focus-visible:ring-0">
              <ModelWarsTable activeTab="use-cases" />
            </TabsContent>
          </motion.div>
        </Tabs>
      </section>

      {/* Insights Section */}
      <section className="container mb-40 grid lg:grid-cols-12 gap-16 relative z-10">
        <motion.div 
          className="lg:col-span-7"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-6 mb-10">
            <div className="w-16 h-16 rounded-[1.5rem] bg-accent-blue/10 flex items-center justify-center border border-accent-blue/20 shadow-2xl shadow-accent-blue/20">
              <BarChart3 className="text-accent-blue w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black tracking-tighter">Failure Analysis</h2>
          </div>
          <div className="glass-card">
            <FailureHeatmap />
          </div>
        </motion.div>
        
        <motion.div 
          className="lg:col-span-5"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-6 mb-10">
            <div className="w-16 h-16 rounded-[1.5rem] bg-accent-indigo/10 flex items-center justify-center border border-accent-indigo/20 shadow-2xl shadow-accent-indigo/20">
              <Info className="text-accent-indigo w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black tracking-tighter">Methodology</h2>
          </div>
          <MethodologyPanel />
        </motion.div>
      </section>

      {/* Social & Sharing */}
      <section className="container pb-40">
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="glass-card !p-20 text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-accent-indigo/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter premium-gradient-text">Prove your dominance.</h2>
          <p className="text-xl md:text-3xl text-text-secondary mb-16 max-w-3xl mx-auto font-medium leading-relaxed">
            Get certified by AgentV and earn your <span className="text-accent-neon">Fintech Reliability badge</span>. Trusted by procurement teams worldwide.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            <button className="btn btn-primary !px-16 !text-base shadow-[0_0_50px_rgba(93,255,168,0.2)] hover:shadow-[0_0_60px_rgba(93,255,168,0.4)]">
              Submit for Audit
            </button>
            <button 
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: 'AgentV Model Wars',
                    text: 'Check out the latest AI agent rankings on AgentV!',
                    url: window.location.href,
                  });
                } else {
                  alert('Share URL: ' + window.location.href);
                }
              }}
              className="btn btn-secondary group/share"
            >
              <Share2 className="w-5 h-5 group-hover/share:scale-110 transition-transform" /> 
              Share Results
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
