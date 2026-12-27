import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import LeadCaptureModal from '../components/ui/LeadCaptureModal';

const posts = [
  {
    title: 'Solving the Agent "Reliability Gap" with Multi-Stage Evals',
    excerpt: 'How we reduced agent hallucinations by 40% using a combination of static analysis and dynamic runtime checks.',
    author: 'Najeed Khan',
    date: 'March 10, 2026',
    category: 'Engineering',
    readTime: '8 min read'
  },
  {
    title: 'Governance-as-Code for AI Agents',
    excerpt: 'Introducing a declarative approach to defining agent boundaries and tool-use restrictions.',
    author: 'Sarah Chen',
    date: 'March 5, 2026',
    category: 'Product',
    readTime: '12 min read'
  },
  {
    title: 'Benchmarking Brahma: The New Standard for Tracing',
    excerpt: 'Detailed performance breakdown of our low-overhead tracing engine vs legacy alternatives.',
    author: 'Alex River',
    date: 'February 28, 2026',
    category: 'Technical',
    readTime: '6 min read'
  }
];

export default function Blog() {
  const [activeAsset, setActiveAsset] = useState<{ title: string; type: string } | null>(null);

  const handleRead = (title: string) => {
    setActiveAsset({ title, type: 'Premium Article' });
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex justify-center mb-6">
            <div className="p-3 rounded-2xl bg-accent-blue/10 text-accent-blue">
              <BookOpen className="w-8 h-8" />
            </div>
          </div>
          <h1 className="text-5xl font-bold tracking-tighter mb-6">Technical <span className="premium-gradient-text">Deep-Dives</span></h1>
          <p className="text-xl text-text-secondary">Insights from the team building the future of agentic infrastructure.</p>
        </div>

        {/* Featured Post */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group cursor-pointer mb-24"
          onClick={() => handleRead('Beyond RAG: The Rise of Agentic Context Re-ranking')}
        >
          <div className="absolute inset-0 bg-accent-blue/5 blur-3xl rounded-3xl group-hover:bg-accent-blue/10 transition-colors"></div>
          <div className="relative grid lg:grid-cols-2 gap-12 p-8 lg:p-12 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all group-hover:border-white/20">
            <div className="aspect-[16/9] rounded-2xl bg-gradient-to-br from-accent-blue/20 to-purple-500/20 flex items-center justify-center border border-white/5">
              <span className="text-4xl">🚀</span>
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-accent-blue mb-6">
                <span>Featured</span>
                <span className="w-1 h-1 rounded-full bg-white/20"></span>
                <span>8 min read</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 group-hover:text-accent-blue transition-colors leading-tight">Beyond RAG: The Rise of Agentic Context Re-ranking</h2>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">Traditional RAG is static. Agents need more. Dive into how dynamic re-ranking algorithms are changing the landscape of high-fidelity agent responses.</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs border border-white/10">NK</div>
                <div>
                   <div className="text-sm font-bold">Najeed Khan</div>
                   <div className="text-xs text-text-secondary">Founder & Lead Engineer</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer flex flex-col"
              onClick={() => handleRead(post.title)}
            >
              <div className="aspect-video rounded-2xl bg-white/5 mb-6 overflow-hidden border border-white/10 transition-all group-hover:border-accent-blue/30 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-bg-dark to-transparent opacity-60"></div>
                <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-bg-dark/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest border border-white/10">
                  {post.category}
                </div>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-text-secondary mb-3 italic">
                <div className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {post.date}</div>
                <div className="flex items-center gap-1.5"><User className="w-3 h-3" /> {post.author}</div>
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-accent-blue transition-colors leading-snug flex-1">{post.title}</h3>
              <p className="text-sm text-text-secondary mb-6 line-clamp-2 leading-relaxed">{post.excerpt}</p>
              <div className="flex items-center gap-2 text-sm font-bold text-accent-blue group-hover:gap-3 transition-all">
                Read Entry <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <LeadCaptureModal 
        isOpen={!!activeAsset} 
        onClose={() => setActiveAsset(null)} 
        assetTitle={activeAsset?.title || ''} 
        assetType={activeAsset?.type || ''} 
      />
    </div>
  );
}
