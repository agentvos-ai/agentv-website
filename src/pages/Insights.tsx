import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight } from 'lucide-react';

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

export default function Insights() {
  const [modalOpen, setModalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [starterPackPreviewOpen, setStarterPackPreviewOpen] = useState(false);
  const [roadmapOpen, setRoadmapOpen] = useState(false);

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
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/80">Intelligence Hub v2.0</span>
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
        {/* [ 02 Resource cards - full width, 2-up grid ] */}
        <SectionDivider label="Technical Briefs" />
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
            type="Sample Report"
            title="Agent Verification Report: Generic Enterprise Suite"
            body="A complete, industrial-grade verification certificate (VC v3.0) for a deterministic evaluation run across 5 industries."
            readTime="5 min"
            format="PDF"
            href="/documents/agent-verification-report-generic.pdf"
          />
          <ResourceCard
            type="Guide"
            title="AES Specification: The Definitive Author's Guide"
            body="Schema reference, validation rules, and 12 worked examples for writing production-quality evaluation scenarios."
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
            eyebrow="New Case Study"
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
    </div>
  );
}
