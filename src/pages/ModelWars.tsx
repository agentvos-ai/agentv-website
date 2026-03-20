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
      <section className="container mb-24 relative">
        <div className="max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Badge variant="destructive" className="mb-8 px-4 py-1.5 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
              <AlertTriangle className="w-3.5 h-3.5 mr-2" /> Live Benchmarking Arena
            </Badge>
            
            <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-[0.9] premium-gradient-text">
              Model Wars: <br />
              Which <span className="text-accent-red italic">Agents</span> Survive?
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary leading-relaxed max-w-2xl mb-12 font-medium">
              Independent, multi-dimensional evaluation of the world's leading agentic models. No "vibe checks" - just raw, verifiable performance data.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <Button size="lg" className="px-8 font-black tracking-widest group">
                Join the Wars 
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="px-8 font-black tracking-widest gap-3">
                <Download className="w-5 h-5" /> Download Data
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Leaderboard Section */}
      <section className="container mb-32 relative z-10">
        <Tabs defaultValue="global" onValueChange={(v) => setActiveTab(v as RankingTab)} className="w-full">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black mb-4 flex items-center gap-4 tracking-tighter">
                <Trophy className="text-accent-amber w-10 h-10" />
                {activeTab === 'global' ? 'Global Rankings' : activeTab === 'industries' ? 'Industry Performance' : 'Use-Case Efficiency'}
              </h2>
              <p className="text-lg text-text-muted font-medium">Updated weekly based on 5,000+ industrial scenarios.</p>
            </motion.div>
            
            <TabsList className="bg-white/5 border-white/10 backdrop-blur-2xl p-1.5 h-auto">
              <TabsTrigger value="global" className="data-[state=active]:bg-accent-indigo data-[state=active]:text-white transition-all">Global</TabsTrigger>
              <TabsTrigger value="industries" className="data-[state=active]:bg-accent-indigo data-[state=active]:text-white transition-all">Industries</TabsTrigger>
              <TabsTrigger value="use-cases" className="data-[state=active]:bg-accent-indigo data-[state=active]:text-white transition-all">Use-Cases</TabsTrigger>
            </TabsList>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-0 overflow-hidden border-white/10 bg-slate-900/40 shadow-2xl shadow-indigo-500/10"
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
      <section className="container mb-32 grid lg:grid-cols-12 gap-12 relative z-10">
        <motion.div 
          className="lg:col-span-7"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-accent-blue/20 flex items-center justify-center border border-accent-blue/30 shadow-lg shadow-accent-blue/20">
              <BarChart3 className="text-accent-blue w-6 h-6" />
            </div>
            <h2 className="text-3xl font-black tracking-tighter">Failure Analysis</h2>
          </div>
          <Card className="bg-slate-900/40 border-white/5 hover:border-white/10 transition-colors">
            <CardContent className="p-8">
              <FailureHeatmap />
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div 
          className="lg:col-span-5"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-accent-indigo/20 flex items-center justify-center border border-accent-indigo/30 shadow-lg shadow-accent-indigo/20">
              <Info className="text-accent-indigo w-6 h-6" />
            </div>
            <h2 className="text-3xl font-black tracking-tighter">Methodology</h2>
          </div>
          <MethodologyPanel />
        </motion.div>
      </section>

      {/* Social & Sharing */}
      <section className="container">
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="p-16 rounded-[4rem] bg-gradient-to-br from-accent-indigo/20 via-slate-900/60 to-transparent border border-white/10 text-center relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute inset-0 bg-accent-indigo/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <h2 className="text-5xl font-black mb-6 tracking-tighter">Prove your dominance.</h2>
          <p className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto font-medium">
            Get certified by AgentEval and earn your <span className="text-accent-green-bright">Fintech Reliability badge</span>. Trusted by procurement teams worldwide.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button size="lg" className="px-12 font-black tracking-widest text-base shadow-2xl shadow-accent-green/30">
              Submit for Audit
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: 'AgentEval Model Wars',
                    text: 'Check out the latest AI agent rankings on AgentEval!',
                    url: window.location.href,
                  });
                } else {
                  alert('Share URL: ' + window.location.href);
                }
              }}
              className="px-8 flex items-center gap-3 group/share"
            >
              <Share2 className="w-5 h-5 group-hover/share:scale-110 transition-transform" /> 
              Share Results
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
