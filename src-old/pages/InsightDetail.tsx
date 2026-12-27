import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Share2, Printer, Download, Clock, BookOpen, ShieldCheck } from 'lucide-react';
import { SidebarCTA } from '../components/insights/GatedCtas';

interface InsightContent {
  title: string;
  category: string;
  readTime: string;
  date: string;
  eyebrow: string;
  body: string;
}

const contentMap: Record<string, InsightContent> = {
  'reliability-gap': {
    title: "The Reliability Gap: How AgentV Closes It",
    category: "Case Study",
    readTime: "8 min",
    date: "March 2026",
    eyebrow: "Engineering Deep Dive",
    body: `
      <p>Semantic scoring matters more than exact-match metrics when agents operate in ambiguous, multi-turn contexts. Here's the calibration methodology behind AgentV's built-in LLM judge, including Pearson correlation and MAE benchmarks against human ground truth across six industries.</p>
      <p>In this comprehensive white paper, we explore the five critical failure classes that evade traditional sandbox testing. Based on data from 5,000+ real-world agent traces, we've identified patterns in production failure that remain invisible to standard "vibe-check" validation.</p>
      <h2>The Five Failure Classes</h2>
      <ul>
        <li><strong>Context Drift:</strong> When an agent loses the thread over multi-turn interactions.</li>
        <li><strong>Tool Hallucination:</strong> Invoking non-existent API endpoints or invalid parameters.</li>
        <li><strong>Security Leakage:</strong> Unintentional disclosure of system prompts or sensitive data under stress.</li>
        <li><strong>Ambiguity Paralysis:</strong> Failing to ask clarifying questions in low-confidence scenarios.</li>
        <li><strong>Instruction Bypass:</strong> Ignoring negative constraints in complex prompt sequences.</li>
      </ul>
      <p>Our research shows that systematic evaluation via AES (Agentic Evaluation Standard) can catch up to 72% of these issues before they reach production. The paper details how to implement these gates within your existing CI/CD pipeline using the AgentV harness.</p>
    `
  },
  'aes-spec': {
    title: "AES Specification: The Definitive Author's Guide",
    category: "Industry Spec",
    readTime: "15 min",
    date: "February 2026",
    eyebrow: "Technical Standard",
    body: `
      <p>The Agentic Evaluation Standard (AES) is a cross-platform schema for defining, versioning, and executing evaluation scenarios for AI agents. This guide provides the complete technical reference for version 1.2 of the specification.</p>
      <h2>Core Principles</h2>
      <p>Unlike traditional NLP benchmarks, AES focuses on <strong>trajectories</strong> rather than just final outputs. Every scenario includes a set of expected state transitions, tool call requirements, and semantic rubrics.</p>
      <pre><code>{
  "version": "1.2",
  "name": "hospitality_booking_v3",
  "type": "multi_turn",
  "goal": "Book a room with specific loyalty constraints",
  "rubrics": ["compliance", "efficiency"]
}</code></pre>
      <p>This document covers schema reference, validation rules, and 12 worked examples for writing production-quality evaluation scenarios across Finance, Healthcare, and Legal domains.</p>
    `
  }
};

export default function InsightDetail() {
  const { id } = useParams<{ id: string }>();
  const data = (id && contentMap[id]) || contentMap['reliability-gap'];

  return (
    <div className="pt-32 pb-20">
      <div className="container">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-12">
          <Link 
            to="/insights" 
            className="flex items-center gap-2 text-sm font-bold text-text-secondary hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Insights
          </Link>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg bg-white/5 border border-white/5 text-text-muted hover:text-white transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 border border-white/5 text-text-muted hover:text-white transition-colors">
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent-cyan mb-4 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                {data.category}
              </div>
              <h1 className="font-display font-extra-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-8">
                {data.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-text-muted font-mono">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {data.readTime} reading</span>
                <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> {data.date}</span>
                <span className="flex items-center gap-1.5 text-accent-green-bright"><Download className="w-3.5 h-3.5" /> 2.4k Accesses</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="prose prose-invert prose-lg max-w-none text-text-secondary leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: data.body }}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-8 lg:sticky lg:top-24 h-fit">
            <SidebarCTA 
              tag="Resource Bundle"
              title="Get the full technical pack"
              sub="Includes the complete PDF report, AES templates, and Luna-Judge reference rubrics."
              downloadHref="/documents/reliability-gap-technical-pack.zip"
            />
            
            <div className="p-8 rounded-3xl bg-white/5 border border-white/5">
              <h4 className="font-display font-bold text-lg text-white mb-6">Related Insights</h4>
              <div className="space-y-6">
                {Object.entries(contentMap).filter(([k]) => k !== id).map(([key, item]) => (
                  <Link key={key} to={`/insights/${key}`} className="block group">
                    <div className="font-mono text-[10px] uppercase text-accent-cyan mb-1">{item.category}</div>
                    <div className="text-sm font-bold text-white group-hover:text-accent-cyan transition-colors line-clamp-2">
                      {item.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
