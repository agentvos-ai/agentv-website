import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronRight, BookOpen, Download, X, Lock, Check, Terminal } from 'lucide-react';
import { captureLead } from '../lib/actions';

// Components
import { ResourceCard, ResourceGrid, InlineStrip, AmbientPrompt, FuturePhaseCard } from '../components/insights/UngatedCtas';
import { SplitCard, SidebarCTA, GatedModal, ModalTrigger } from '../components/insights/GatedCtas';
import { ProductionReadinessCalculator, RoiEstimator } from '../components/insights/Calculators';
import { CaseStudyPreviewModal } from '../components/insights/CaseStudyPreviewModal';
import { StarterPackPreviewModal } from '../components/insights/StarterPackPreviewModal';
import { ResearchRoadmapModal } from '../components/insights/ResearchRoadmapModal';

/**
 * Editorial Prose Segment - For narrative flow
 */
const ArticleSegment = ({ title, body }: { title: string; body: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className="max-w-3xl mx-auto py-12 md:py-20"
  >
    <h2 className="guru-title text-3xl md:text-5xl mb-8 leading-[1.1]">{title}</h2>
    <div className="text-text-secondary text-lg md:text-xl leading-relaxed opacity-80 space-y-6">
      {body.split('\n\n').map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </div>
  </motion.div>
);


const SectionDivider = ({ label }: { label: string }) => (
  <div className="relative py-24 flex items-center gap-8">
    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-white/10" />
    <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-text-muted whitespace-nowrap px-4 border border-white/10 py-2 rounded-full backdrop-blur-sm">
      {label}
    </span>
    <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 via-white/10 to-transparent" />
  </div>
);

const featuredPaper = {
  category: "Featured Board Briefing",
  title: "Who's Liable When Your AI Agent Is Wrong?",
  body: "A board-level briefing outlining the legal, operational, and regulatory liability frameworks for autonomous AI agents. This briefing provides critical guidance for board members, chief financial officers, general counsels, and AI transformation leaders on risk mitigation and accountability structures.",
  readTime: "7 min",
  pdfUrl: "/documents/board-briefing-whos-liable.pdf",
  gated: false
};

const researchPapers = [
  {
    category: "Core Strategic White Paper",
    title: "The Verification Crisis Blocking Enterprise-Scale AI Adoption",
    body: "An analysis of the sandbox illusion, the limitations of traditional vibe-check evaluations, and the regulatory and business frameworks driving board-level AI verification demands.",
    readTime: "20 min",
    pdfUrl: "/documents/the-verification-crisis-blocking-enterprise-scale-ai-adoption.pdf",
    htmlUrl: "/documents/the-verification-crisis-blocking-enterprise-scale-ai-adoption.html",
    gated: false
  },
  {
    category: "AI SDLC Reference Design",
    title: "Enterprise Agentic SDLC Marketecture",
    body: "An architectural reference design bridging non-deterministic AI development, CI/CD artifact registries, and hard pre-deployment verification gating with AgentV OS.",
    readTime: "1-page",
    pdfUrl: "/documents/enterprise-agentic-sdlc-marketecture-agentv-os.pdf",
    htmlUrl: "/documents/enterprise-agentic-sdlc-marketecture-agentv-os.pdf",
    gated: false,
    isNew: true
  },
  {
    category: "AI Governance Control Plane",
    title: "Enterprise Agentic Governance Stack Marketecture",
    body: "A control plane and vendor landscape blueprint mapping multi-agent swarms, LLM gateways, Policy-as-Code, and compliance tooling with pre-deployment release gating.",
    readTime: "1-page",
    pdfUrl: "/documents/enterprise-agentic-governance-stack-marketecture-agentv-os.pdf",
    htmlUrl: "/documents/enterprise-agentic-governance-stack-marketecture-agentv-os.pdf",
    gated: false,
    isNew: true
  },
  {
    category: "CTO Primer",
    title: "AgentV: Verification Infrastructure for Enterprise AI",
    body: "The definitive CTO guide to AgentV OS core architecture, featuring quantum-safe audit trails, scenario corpus design, cryptographic provenance, and governance layers.",
    readTime: "10 min",
    pdfUrl: "/documents/agentv-verification-os-cto-technical-paper.pdf",
    htmlUrl: "/documents/agentv-verification-os-cto-technical-paper.html",
    gated: false
  },
  {
    category: "Enterprise Agentic AI Stack",
    title: "Enterprise Agentic AI Stack Architecture - Executive Deck",
    body: "An executive briefing and architecture deck outlining state parity verification, cryptographic provenance, and zero-touch release gating for enterprise agents.",
    readTime: "10 min",
    pdfUrl: "/documents/enterprise-agentic-ai-stack-architecture-executive-deck.pdf",
    htmlUrl: "/documents/enterprise-agentic-ai-stack-architecture-executive-deck.pdf",
    gated: false,
    isNew: true
  },
  {
    category: "Architectural Taxonomy",
    title: "The Enterprise AI Agent Failure Taxonomy",
    body: "The definitive 11-mode hierarchical classification framework organized across 4 strategic domains, cataloging silent failure risks across multi-agent workflows, long sessions, and regulated enterprise environments.",
    readTime: "7 min",
    pdfUrl: "/documents/the-enterprise-ai-agent-failure-taxonomy.pdf",
    htmlUrl: "/documents/the-enterprise-ai-agent-failure-taxonomy.html",
    gated: true
  },
  {
    category: "Technical White Paper",
    title: "Silent State Divergence: The Hidden Failure Mode Behind Enterprise AI Incidents",
    body: "An engineering deep dive into the mechanics of Silent State Divergence (SSD) where minor, compounding context deviations lead to catastrophic, undetected operational failures.",
    readTime: "10 min",
    pdfUrl: "/documents/silent-state-divergence-whitepaper.pdf",
    htmlUrl: "/documents/silent-state-divergence-whitepaper.html",
    gated: false
  },
  {
    category: "Integration Architecture",
    title: "Securing Agentic Tool Integration: AgentV & MCP",
    body: "Reference architecture and deployment boundaries for securing Model Context Protocol (MCP) integrations, neutralizing risks like privilege escalation and tool hallucination.",
    readTime: "15 min",
    pdfUrl: "/documents/agentv-mcp-servers-whitepaper.pdf",
    htmlUrl: "/documents/agentv-mcp-servers-whitepaper.html",
    gated: true
  },
  {
    category: "Stress-Test Engineering",
    title: "AgentV Mutator Framework",
    body: "A deep dive into the mechanics of the AgentV Mutator framework, detailing the mutation tier taxonomy and how chaos mutation isolates vulnerabilities in agent orchestration graphs.",
    readTime: "8 min",
    pdfUrl: "/documents/agentv-mutation-framework-whitepaper.pdf",
    htmlUrl: "/documents/agentv-mutation-framework-whitepaper.html",
    gated: true
  }
];

const GatedPaperModal = ({
  isOpen,
  onClose,
  paper
}: {
  isOpen: boolean;
  onClose: () => void;
  paper: { title: string; pdfUrl: string; htmlUrl: string } | null;
}) => {
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setFirstName('');
      setLastName('');
      setEmail('');
      setCompany('');
      setRole('');
      setErrorMessage('');
    }
  }, [isOpen]);

  if (!paper) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-dark/80 backdrop-blur-2xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="relative w-full max-w-[550px] glass-card !p-0 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border-white/10"
          >
            <div className="h-2 w-full bg-gradient-to-r from-accent-indigo via-accent-cyan to-accent-green-bright" />

            <div className="p-10 md:p-14">
              <button
                onClick={onClose}
                className="absolute top-8 right-8 p-3 rounded-full bg-white/5 border border-white/5 text-text-muted hover:text-white transition-all hover:rotate-90 duration-500"
              >
                <X className="w-4 h-4" />
              </button>

              <AnimatePresence mode="wait">
                {status === 'idle' ? (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-widest text-accent-cyan mb-4 flex items-center gap-2">
                      <Lock className="w-3 h-3 text-accent-cyan" />
                      Exclusive Research
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Unlock <span className="text-accent-cyan">{paper.title}</span>
                    </h3>
                    <p className="text-sm text-text-secondary mb-8 leading-relaxed">
                      Enter your corporate details below to unlock the full in-depth technical research paper.
                    </p>

                    {errorMessage && (
                      <p className="text-xs text-red-500 text-center mb-4">{errorMessage}</p>
                    )}

                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setStatus('processing');
                        setErrorMessage('');
                        try {
                          const fullName = `${firstName} ${lastName}`.trim();
                          const result = await captureLead({
                            name: fullName,
                            email,
                            company,
                            role: role || 'Professional',
                            assetTitle: paper.title,
                            assetType: 'Whitepaper'
                          });
                          if (result.success || (result.error && result.error.includes('not configured'))) {
                            setStatus('success');
                          } else {
                            setErrorMessage(result.error || 'Failed to submit.');
                            setStatus('idle');
                          }
                        } catch (err: any) {
                          setErrorMessage(err.message || 'Submission error');
                          setStatus('idle');
                        }
                      }}
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                          type="text"
                          placeholder="First Name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                        />
                        <input
                          className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                          type="text"
                          placeholder="Last Name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                      <input
                        className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                        type="email"
                        placeholder="Work Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <input
                        className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                        type="text"
                        placeholder="Company name"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        required
                      />
                      <input
                        className="w-full bg-bg-dark border border-white/10 rounded-xl p-3 text-sm text-white focus:border-accent-cyan outline-none transition-all placeholder:text-text-muted/50"
                        type="text"
                        placeholder="Job Title / Role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        required
                      />
                      <button type="submit" className="btn btn-primary w-full py-4 text-sm mt-2">
                        Unlock Document
                      </button>
                    </form>
                    <p className="text-[9px] text-text-muted text-center mt-4">By unlocking, you agree to receive updates from AgentV. You can unsubscribe at any time.</p>
                  </motion.div>
                ) : status === 'processing' ? (
                  <div key="processing" className="py-24">
                    <div className="flex flex-col items-center justify-center space-y-6">
                      <div className="relative w-16 h-16">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 border-2 border-accent-cyan/20 border-t-accent-cyan rounded-full"
                        />
                        <Terminal className="absolute inset-0 m-auto w-6 h-6 text-accent-cyan opacity-50" />
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-cyan animate-pulse">
                        Granting Access...
                      </div>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="flex flex-col items-center justify-center text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent-green-bright/10 border border-accent-green-bright/20 flex items-center justify-center text-accent-green-bright mb-6 shadow-[0_0_30px_rgba(0,232,122,0.2)]">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="font-display font-black text-2xl text-white italic uppercase tracking-tight mb-2">Access Granted</div>
                    <div className="text-sm text-text-muted max-w-[320px] leading-relaxed mb-8">
                      You now have full access to <strong>{paper.title}</strong>.
                    </div>
                    <div className="grid grid-cols-2 gap-4 w-full">
                      <a
                        href={paper.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-white transition-all text-center"
                      >
                        <BookOpen className="w-4 h-4" /> Read Web
                      </a>
                      <a
                        href={paper.pdfUrl}
                        download
                        className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 hover:bg-accent-cyan/20 text-xs font-bold text-accent-cyan transition-all text-center"
                      >
                        <Download className="w-4 h-4" /> Download PDF
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ResearchPaperCard = ({
  category,
  title,
  body,
  readTime,
  pdfUrl,
  htmlUrl,
  gated,
  isNew,
  onGateTrigger
}: {
  category: string;
  title: string;
  body: string;
  readTime: string;
  pdfUrl: string;
  htmlUrl: string;
  gated?: boolean;
  isNew?: boolean;
  onGateTrigger?: (paper: { title: string; pdfUrl: string; htmlUrl: string }) => void;
}) => {
  const handleAction = (e: React.MouseEvent) => {
    if (gated && onGateTrigger) {
      e.preventDefault();
      onGateTrigger({ title, pdfUrl, htmlUrl });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true }}
      className="group relative flex flex-col h-full glass-card hover:border-accent-cyan/30 transition-all duration-300"
    >
      {isNew && (
        <div className="absolute -top-[40px] left-50 z-20 flex items-center gap-1 px-2 py-0.5 rounded bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan font-mono text-[8px] font-black uppercase tracking-widest shadow-[0_0_12px_rgba(0,186,255,0.4)] animate-pulse w-fit">
          NEW RELEASE
        </div>
      )}
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent-cyan mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan shrink-0 animate-pulse" />
          {category}
        </div>

        <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-accent-cyan transition-colors">
          {title}
        </h3>

        <p className="text-sm text-text-secondary leading-relaxed mb-8 flex-grow">
          {body}
        </p>

        <div className="mt-auto pt-6 border-t border-white/5 flex flex-col gap-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-text-muted mb-1">
            <span>⏱ {readTime}</span>
            <span>📄 {gated ? "🔒 Access" : "🔑 View"} Research</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <a
              href={htmlUrl}
              onClick={handleAction}
              target={gated ? undefined : "_blank"}
              rel="noreferrer"
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-white transition-all text-center"
            >
              <BookOpen className="w-3.5 h-3.5" /> View Web
            </a>
            <a
              href={pdfUrl}
              onClick={handleAction}
              download={gated ? undefined : true}
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 hover:bg-accent-cyan/20 text-xs font-bold text-accent-cyan transition-all text-center"
            >
              <Download className="w-3.5 h-3.5" /> Get PDF
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Insights() {
  const [modalOpen, setModalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [starterPackPreviewOpen, setStarterPackPreviewOpen] = useState(false);
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const [gatedPaper, setGatedPaper] = useState<{ title: string; pdfUrl: string; htmlUrl: string } | null>(null);

  // Stagger variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-48">
      {/* Hero Section */}
      <section className="container-custom mb-20 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-accent-indigo/10 blur-[150px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-6">
            <Sparkles className="w-4 h-4 text-accent-amber animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/80">Intelligence Hub</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-7xl text-white italic tracking-tighter leading-[0.95] mb-8">
            Scaling <span className="premium-gradient-text">Reliability</span> <br />
            through Rigor.
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed opacity-80">
            Stop guessing your agent's safety margin. Our research library provides the benchmarks, patterns, and tools needed to ship autonomous systems with extreme confidence.
          </p>
        </motion.div>
      </section>

      {/* Main Content Loop */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container-custom"
      >
        {/* Enterprise Research & White Papers Section */}
        <SectionDivider label="Enterprise Research & White Papers" />

        {/* Featured Paper Card */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-accent-cyan/30 bg-bg-dark/60 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,186,255,0.15)] group hover:border-accent-cyan/50 transition-all duration-500"
          >
            {/* Ambient background glow inside the card */}
            <div className="absolute -right-24 -top-24 w-96 h-96 bg-accent-cyan/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-accent-cyan/15 transition-all duration-500" />

            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 font-mono text-[9px] uppercase tracking-[0.2em] text-accent-cyan mb-6">
                  <Sparkles className="w-3.5 h-3.5 text-accent-cyan animate-pulse" />
                  Featured Board Briefing
                </div>
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight tracking-tight group-hover:text-accent-cyan transition-colors duration-300">
                  {featuredPaper.title}
                </h2>
                <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-6 opacity-90">
                  {featuredPaper.body}
                </p>
                <div className="flex items-center gap-6 font-mono text-xs text-text-muted">
                  <span className="flex items-center gap-1.5">⏱ {featuredPaper.readTime}</span>
                  <span className="flex items-center gap-1.5">📄 Board Level Insights</span>
                </div>
              </div>
              <div className="w-full md:w-auto shrink-0">
                <a
                  href={featuredPaper.pdfUrl}
                  download
                  className="flex items-center justify-center gap-3 py-4 px-8 rounded-xl bg-accent-cyan text-bg-dark hover:bg-white hover:text-bg-dark font-bold text-sm transition-all duration-300 shadow-[0_4px_20px_rgba(0,186,255,0.3)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.3)] text-center w-full md:w-auto font-mono uppercase tracking-wider"
                >
                  <Download className="w-4 h-4" /> Download Briefing
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {researchPapers.map((paper, index) => (
            <ResearchPaperCard key={index} {...paper} onGateTrigger={setGatedPaper} />
          ))}
        </div>

        {/* [ 02 Resource cards - full width, 2-up grid ] */}
        <SectionDivider label="Business Assessments & Technical Briefs" />
        <ResourceGrid>
          <ResourceCard
            type="Case Study"
            title="Achieving Production Confidence for AI Agents"
            body="How enterprises move from 'vibe-check' validation to evidence-driven deployment with deterministic replay and AES benchmarks."
            readTime="8 min"
            format="PDF"
            href="/documents/production-confidence-case-study.pdf"
          />
          <ResourceCard
            type="Special Report"
            title="The Verification Imperative: Why Agent Trust Infra Can No Longer Wait"
            body="An analysis of why enterprises need to invest in agent verification infrastructure to ensure the safety and ROI of their AI agents."
            readTime="5 min"
            format="PDF"
            href="/documents/agent-verification-report-generic.pdf"
          />
          <ResourceCard
            type="Guide"
            title="AES Specification: The Definitive Author's Guide"
            body="Schema reference, validation rules, and examples for writing production-quality evaluation scenarios."
            readTime="15 min"
            format="Docs"
            href="/docs/aes-spec"
          />
        </ResourceGrid>

        {/* [ Article 1 ] */}
        <ArticleSegment
          title="The death of the static test suite."
          body={`For decades, we relied on unit tests. If Input A yields Output B, the test passes. But in the world of autonomous agents, indeterminacy is the feature, not the bug.

A dynamic check can't verify if an agent acted ethically when faced with conflicting instructions, or if a chain-of-thought process was technically sound even if the final answer was correct. We need dynamic evaluation: systems that score systems.`}
        />

        {/* [ 01 Inline strip ] */}
        <div className="my-16">
          <InlineStrip
            eyebrow="Case Study"
            title="The Reliability Gap: How AgentV closes it"
            sub="8-chapter deep dive on production failure modes across 5,000+ scenarios"
            primaryLabel="Download PDF"
            primaryHref="/documents/reliability-gap-case-study.pdf"
            ghostLabel="Preview"
            onPreview={() => setIsPreviewOpen(true)}
          />
        </div>

        {/* [ Article 2 ] */}
        <ArticleSegment
          title="Scenarios are the new code."
          body={`Your evaluation library is now as important as your production source. A library with 500 low-quality scenarios is significantly worse than 50 high-stakes edge cases.

We design 'stress scenarios' - environments where we intentionally degrade context, introduce emotional manipulators, or inject conflicting tools. Only then do we know the true breaking point of the model.`}
        />

        {/* [ Article 3 ] */}
        <ArticleSegment
          title="The CI/CD Gate."
          body="Reliability isn't a one-time event; it's a constant posture. Every PR should trigger a full AES scenario run. If the pass rate drops even 1%, the build should fail. This is the only way to prevent regression in systems as complex as tool-using agents."
        />

        {/* [ 10 Readiness calculator - full width feature row ] */}
        <div className="my-24">
          <ProductionReadinessCalculator />
        </div>

        {/* [ Article 4 + sidebar: 07 sidebar CTA ] */}
        <div className="grid lg:grid-cols-3 gap-12 my-20 items-start">
          <div className="lg:col-span-2">
            <ArticleSegment
              title="Rubric Calibration."
              body={`When an LLM scores another LLM, who watches the watchmen? The answer is Pearson correlation. We measure the alignment between your highest-performing human evaluators and Luna-Judge.

If the alignment is below 0.85, your rubrics are ambiguous. We call this 'Eval-Drift', and it's the #1 reason why platform teams lose trust in automated evaluation.`}
            />
          </div>
          <div className="lg:col-span-1 lg:sticky lg:top-24 pt-12 h-fit">
            <SidebarCTA
              tag="Premium Guide"
              title="Luna-Judge Calibration Playbook"
              sub="Rubric authoring, human-eval alignment, and domain-specific tuning for Finance, Healthcare, and Legal."
              downloadHref="/documents/luna-judge.pdf"
            />
          </div>
        </div>

        {/* [ 11 ROI estimator - full width feature row ] */}
        <div className="my-24">
          <RoiEstimator />
        </div>

        {/* [ 06 Split card - full width anchor ] */}
        <div className="my-24">
          <SplitCard downloadHref="/documents/invisible-failures.pdf" />
        </div>

        {/* [ Article 5 + sidebar: 07 sidebar CTA variant ] */}
        <div className="grid lg:grid-cols-3 gap-12 my-20 items-start">
          <div className="lg:col-span-2">
            <ArticleSegment
              title="Adversarial Paradigms."
              body={`Standard testing is cooperative. Adversarial testing is combative. We use Luna-Judge not just as an evaluator, but as an attacker - searching for the shortest prompt that causes your agent to leak system instructions or bypass safety gates.

True reliability is only found in the struggle.`}
            />
          </div>
          <div className="lg:col-span-1 lg:sticky lg:top-24 pt-12 h-fit">
            <SidebarCTA
              tag="Premium Guide"
              title="Stress-Test Pack"
              sub="Red-teaming rubrics for tool-calling agents and complex multi-turn logic."
              perks={[
                "Adversarial mutation scenarios (100+ tests)",
                "Calibration scripts (Spearman's Rho)",
                "AES-Forensic-v1.6 Failure Taxonomy"
              ]}
              downloadHref="/documents/adversarial-stress-test-pack.zip"
            />
          </div>
        </div>

        {/* [ 08 Modal trigger - contextual, near quickstart content ] */}
        <div className="my-16">
          <ModalTrigger
            label="Everything a platform team needs to ship eval-gated CI pipelines: scenario templates, Luna-Judge rubrics, and GitHub Actions integration for 5 industries."
            onOpen={() => setModalOpen(true)}
            onPreview={() => setStarterPackPreviewOpen(true)}
          />
        </div>

        {/* [ 04 Ambient GitHub strip ] - last live CTA */}
        <div className="my-24">
          <AmbientPrompt />
        </div>

        {/* ─── Coming Soon ──────────────────────────────────────── */}
        <div className="mt-48 relative">
          <SectionDivider label="Future Phases" />

          <div className="grid md:grid-cols-2 gap-8 mt-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {/* [ 03 Model Wars banner - greyed out ] */}
            <FuturePhaseCard
              icon="📊"
              title="Model Wars: Benchmark Report 2026"
              eyebrow="Awaiting benchmark data"
            />
            {/* [ 05 Enterprise report card - greyed out ] */}
            <FuturePhaseCard
              icon="📬"
              title="2026 Enterprise Agent Reliability Report"
              eyebrow="Awaiting aggregate data"
            />
          </div>

          <div className="mt-16 text-center">
            <motion.button
              whileHover={{ y: -2 }}
              onClick={() => setRoadmapOpen(true)}
              className="font-mono text-[9px] uppercase tracking-[0.4em] text-text-muted hover:text-white transition-all flex items-center gap-2 mx-auto"
            >
              View Research Roadmap <ChevronRight className="w-3 h-3" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Gated Modal */}
      <GatedModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <CaseStudyPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
      />
      <StarterPackPreviewModal
        isOpen={starterPackPreviewOpen}
        onClose={() => setStarterPackPreviewOpen(false)}
      />
      <ResearchRoadmapModal
        isOpen={roadmapOpen}
        onClose={() => setRoadmapOpen(false)}
      />
      <GatedPaperModal
        isOpen={!!gatedPaper}
        onClose={() => setGatedPaper(null)}
        paper={gatedPaper}
      />
    </div>
  );
}
