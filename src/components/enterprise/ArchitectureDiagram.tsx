import React, { useState, useCallback } from 'react';

interface ArchitectureAnalyticsParams {
  readonly action: 'inspect_node';
  readonly nodeId: string;
  readonly nodeTitle: string;
}

const ArchitectureAnalytics = {
  trackInteraction: (params: ArchitectureAnalyticsParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'architecture_diagram_interaction', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'architecture_diagram_interaction', payload: params },
        })
      );
    }
  },
};

export interface ArchitectureNode {
  readonly id: string;
  readonly stepNumber: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly technicalSpecification: string;
  readonly protocolTag: string;
}

const ARCHITECTURE_NODES: readonly ArchitectureNode[] = [
  {
    id: 'agent',
    stepNumber: '01',
    title: 'Autonomous Agent Runtime',
    category: 'Ingress Source',
    summary: 'AI agents (LangGraph, AutoGen, Claude, Gemini, OpenAI) generate proposed tool invocations and API actions.',
    technicalSpecification: 'Supports leading foundation models and multi-agent frameworks through standardized pre-deployment test adapters.',
    protocolTag: 'Framework Adapter',
  },
  {
    id: 'interceptor',
    stepNumber: '02',
    title: 'Pre-Deployment Verification Harness',
    category: 'CI/CD Pipeline Trigger',
    summary: 'Captures proposed agent tool calls and workflow transitions inside CI/CD pipelines before any release reaches production.',
    technicalSpecification: 'Executes deterministic pre-release test suites across HTTP APIs, tool schemas, and multi-turn agent workflows.',
    protocolTag: 'CI/CD Release Gate',
  },
  {
    id: 'shims',
    stepNumber: '03',
    title: 'Isolated Enterprise Sandboxes',
    category: 'State Virtualization',
    summary: 'Sandboxed enterprise environments evaluate proposed agent actions against realistic CRM, ERP, EHR, and ledger states without touching production.',
    technicalSpecification: 'Ephemeral state containers mirroring CRM, ERP, EHR, and vector database APIs (Salesforce, Snowflake, Milvus, Stripe, Jira).',
    protocolTag: 'Enterprise Sandboxes',
  },
  {
    id: 'engine',
    stepNumber: '04',
    title: 'State Parity & Stress-Test Engine',
    category: 'Evaluation Engine',
    summary: 'Verifies downstream state parity and runs adversarial, operational, and regulatory stress tests against policy assertions.',
    technicalSpecification: 'Evaluates workflow invariants, NIST AI RMF controls, and statutory boundary conditions against expected downstream system state.',
    protocolTag: 'Stress-Test Engine',
  },
  {
    id: 'verdict',
    stepNumber: '05',
    title: 'Fail-Closed Release Gate',
    category: 'Enforcement Boundary',
    summary: 'Approves verified releases or blocks deployment automatically, routing boundary exceptions to human-in-the-loop (HITL) review.',
    technicalSpecification: 'Deterministic CI/CD release gate supporting automated build blocks and Slack/Jira release-approval workflows.',
    protocolTag: 'Fail-Closed Boundary',
  },
  {
    id: 'audit',
    stepNumber: '06',
    title: 'Cryptographic Audit & Ledger',
    category: 'Evidentiary Output',
    summary: 'Generates cryptographically signed, replayable execution records for internal audit and regulatory examination.',
    technicalSpecification: 'Produces cryptographically signed audit trails signed via Ed25519 and post-quantum ML-DSA-65 algorithms, streamed to APM/SIEM sinks.',
    protocolTag: 'Ed25519 / ML-DSA-65',
  },
];

export const ArchitectureDiagram: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>('interceptor');

  const handleNodeClick = useCallback((node: ArchitectureNode) => {
    setActiveNodeId(node.id);
    ArchitectureAnalytics.trackInteraction({
      action: 'inspect_node',
      nodeId: node.id,
      nodeTitle: node.title,
    });
  }, []);

  const activeNode =
    ARCHITECTURE_NODES.find((n) => n.id === activeNodeId) ?? ARCHITECTURE_NODES[1];

  return (
    <section
      aria-label="AgentV Enterprise Verification Architecture Diagram"
      className="bg-surface-base text-secondary py-16 lg:py-24 border-b border-brand-dark/25 font-sans relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-accent/20 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-dark/50 bg-brand-dark/20 text-brand-accent font-mono text-xs font-semibold tracking-wider uppercase mb-4 shadow-[0_0_12px_rgba(93,255,168,0.1)]">
            <span className="w-2 h-2 rounded-full bg-brand-accent" />
            Enterprise Architecture &amp; Data Flow
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-snug mb-4">
            Deterministic Verification Architecture
          </h2>

          <p className="text-sm sm:text-base text-secondary/75 leading-relaxed font-sans">
            How AgentV tests, verifies, and cryptographically signs autonomous agent workflows before release to enterprise production.
          </p>
        </div>

        {/* Interactive Pipeline Node Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {ARCHITECTURE_NODES.map((node) => {
            const isActive = node.id === activeNodeId;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleNodeClick(node)}
                className={`text-left p-5 rounded-xl border transition-all duration-200 flex flex-col justify-between group touch-manipulation focus:outline-none ${
                  isActive
                    ? 'bg-surface-overlay border-brand-accent/60 shadow-[0_0_20px_rgba(93,255,168,0.15)] ring-1 ring-brand-accent'
                    : 'bg-surface-raised border-brand-dark/40 hover:border-brand-accent/40 hover:bg-surface-overlay'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-bold text-brand-accent bg-brand-dark/30 px-2.5 py-1 rounded border border-brand-dark/50">
                      Step {node.stepNumber}
                    </span>
                    <span className="font-mono text-xs text-secondary/60 bg-white/5 px-2.5 py-0.5 rounded border border-brand-dark/30">
                      {node.protocolTag}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-brand-accent transition-colors mb-2">
                    {node.title}
                  </h3>

                  <p className="text-xs text-secondary/75 leading-relaxed font-sans mb-4">
                    {node.summary}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-brand-dark/20 flex items-center justify-between text-xs font-mono">
                  <span className="text-secondary/50">{node.category}</span>
                  <span className={`text-brand-accent transition-transform ${isActive ? 'translate-x-1 font-bold' : 'group-hover:translate-x-0.5'}`}>
                    {isActive ? 'Inspecting &rarr;' : 'Inspect &rarr;'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Node Deep Dive Inspector Panel */}
        <div className="bg-surface-raised border border-brand-dark/50 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-6 border-b border-brand-dark/30">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-brand-accent bg-brand-dark/30 px-3 py-1 rounded border border-brand-dark/50">
                Step {activeNode.stepNumber} Verification Layer
              </span>
              <span className="font-mono text-xs text-secondary/60 uppercase tracking-wider">
                {activeNode.category}
              </span>
            </div>

            <span className="font-mono text-xs font-semibold text-brand-accent bg-white/5 px-3 py-1 rounded border border-brand-dark/30">
              {activeNode.protocolTag}
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
            {activeNode.title}
          </h3>

          <p className="text-sm sm:text-base text-secondary/90 leading-relaxed font-sans mb-6">
            {activeNode.summary}
          </p>

          <div className="p-4 sm:p-5 rounded-xl bg-surface-base border border-brand-dark/40 space-y-2">
            <div className="font-mono text-xs text-brand-accent uppercase font-bold tracking-wider">
              Technical Implementation Specification:
            </div>
            <div className="text-xs sm:text-sm text-secondary/80 leading-relaxed font-sans">
              {activeNode.technicalSpecification}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ArchitectureDiagram;