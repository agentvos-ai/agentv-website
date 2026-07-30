import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Zap, ChevronRight, Activity,
  Search, Cpu, FileCheck, Globe, Lock,
  Layers, Database,
  Puzzle, Server, History, Hammer, GraduationCap,
  Binary, GitMerge
} from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';

// Official 7-Persona Documentation Baseline (v1.6.0 Industrial)
const DOCS_DATA = [
  {
    persona: 'Integrator',
    id: 'integrator',
    description: 'Framework-agnostic agent orchestration and contract enforcement.',
    externalUrl: 'https://najeed.github.io/ai-agent-eval-harness/dev/integrator/quickstart/',
    icon: Cpu,
    color: 'accent-blue',
    sections: [
      {
        id: 'quickstart',
        title: '120-Second Quickstart',
        desc: 'Execute a deterministic, high-fidelity evaluation on your local machine with zero external dependencies.',
        steps: [
          { title: 'Environment Prep', cmd: 'git clone https://github.com/najeed/ai-agent-eval-harness.git\npython -m venv venv && source venv/bin/activate\npip install -e .' },
          { title: 'Initialize Baseline', cmd: 'agentv quickstart' },
          { title: 'Run Evaluation', cmd: 'agentv evaluate --path industries/finance/scenarios/loan_risk.json' },
          { title: 'Inspect Trace', cmd: 'agentv console' }
        ]
      },
      {
        id: 'contract',
        title: 'Interaction Contract',
        desc: 'The official Agent Interaction Contract (AIC) ensures that any agent (LangGraph, CrewAI, AutoGPT) can communicate with the harness using a standardized protocol.',
        code: `{
  "method": "POST",
  "path": "/execute_task",
  "payload": {
    "task_description": "audit_sweep_001",
    "turn": 4,
    "history": [...],
    "input_payload": "v1.6.0_stable"
  }
}`,
        table: [
          { marker: 'PHASE', detail: 'Strategic mission segments.', level: 'Level 1' },
          { marker: 'SUBTASK', detail: 'Discrete tactical objectives.', level: 'Level 2' },
          { marker: 'ACTION', detail: 'The agent\'s specific decision/tool-call.', level: 'Level 3' },
          { marker: 'STEP', detail: 'Atomic execution units within a tool.', level: 'Level 4' }
        ]
      },
      {
        id: 'benchmark-uris',
        title: 'Benchmark URIs',
        desc: 'Native resolution for industrial and research benchmarks.',
        list: [
          { name: 'gaia://', detail: 'GAIA 2023 full dataset resolution.' },
          { name: 'assistantbench://', detail: 'Official AssistantBench task registry.' }
        ]
      },
      {
        id: 'shadow-mode',
        title: 'Shadow Mode Integration',
        desc: 'Observe and evaluate agents in real-time without interfering with production traffic.',
        list: [
          { name: 'Passive Observation', detail: 'Intercepts agent actions via middleware hooks.' },
          { name: 'Side-by-Side Eval', detail: 'Runs the industrial judge alongside live decision-making.' },
          { name: 'Zero-Latency Gap', detail: 'Asynchronous evaluation prevents production bottlenecks.' }
        ]
      },
      {
        id: 'response-protocol',
        title: 'Response Protocol',
        desc: 'The agent must return an Action Object indicating its next step. AgentV supports parallel execution and HITL intervention.',
        grid: [
          { category: 'call_tool', desc: 'Execute a single sandboxed tool.', icon: Hammer },
          { category: 'call_multiple_tools', desc: 'Execute a bundle of tools in parallel.', icon: Zap },
          { category: 'final_answer', desc: 'Terminate session with accomplishment summary.', icon: FileCheck },
          { category: 'hitl_pause', desc: 'Pause for human intervention.', icon: Activity }
        ]
      },
      {
        id: 'identity-discovery',
        title: 'Identity Discovery (v1.6.0)',
        desc: 'Priority for resolving agent and scenario identities during an evaluation.',
        list: [
          { name: 'Scenario Metadata', detail: 'Primary keys (metadata.id, metadata.name).' },
          { name: 'Scenario Root', detail: 'Fallback to top-level id or run_id.' },
          { name: 'Dynamic Discovery', detail: 'Heuristic matching of metadata.model.' },
          { name: 'CLI Overrides', detail: 'The --agent-name or --run-id flags.' }
        ]
      },
      {
        id: 'mcp-verification',
        title: 'MCP Verification Layer',
        desc: 'AgentV acts as a synchronous verification layer for Model Context Protocol (MCP) clients and servers to secure tool usage.',
        list: [
          { name: 'Transport Interception', detail: 'Synchronously intercepts JSON-RPC 2.0 payloads on stdin/stdout or Server-Sent Events (SSE) to block unauthorized tools.' },
          { name: 'Stateful DAG Gating', detail: 'Evaluates tool trajectories against a Directed Acyclic Graph (DAG) of dependencies to enforce transaction order (e.g. charge payment before DB write).' },
          { name: 'Mutation & Chaos Simulation', detail: 'Simulates failures, latency jitter, and API timeouts in staging to test agent resilience and error recovery path execution.' }
        ]
      }
    ]
  },
  {
    persona: 'Evaluator',
    id: 'evaluator',
    description: 'Operation-level orchestration, triage, and failure diagnostics.',
    externalUrl: 'https://najeed.github.io/ai-agent-eval-harness/dev/evaluator/taxonomy/',
    icon: Activity,
    color: 'accent-green',
    sections: [
      {
        id: 'publication-suite',
        title: 'Advanced Publication Suite',
        desc: 'Professional-grade conductor logic for large-scale agent benchmarking campaigns.',
        grid: [
          { category: 'Pilot Mode', desc: 'Rapid 5-run iteration for integration testing.', icon: Zap },
          { category: 'Model Wars', desc: 'Benchmarking multiple agents in a single pass.', icon: Globe },
          { category: 'Parallel Scaling', desc: 'N-worker concurrency for industrial throughput.', icon: Layers },
          { category: 'Path Slicing', desc: 'Targeting specific verticals or difficulties.', icon: GitMerge }
        ]
      },
      {
        id: 'forensic-diagnostics',
        title: 'Forensic Diagnostics (explain)',
        desc: 'Deep trace analysis with Tiered Confidence Scoring (Explicit vs. Induced vs. Heuristic).',
        list: [
          { name: 'Confidence Scoring', detail: 'Explicit (100%), Induced (85%), Heuristic (50%).' },
          { name: 'Remediation Advice', detail: 'Targeted prompts for agent policy refinement.' },
          { name: 'Pinpoint Divergence', detail: 'Identifies the exact turn where trust was broken.' }
        ]
      },
      {
        id: 'discovery-engine',
        title: 'Discovery Engine',
        desc: 'Ensures only sanctioned simulators are activated during an evaluation.',
        table: [
          { tier: '1', policy: 'Master Gate', detail: 'Controlled by GLOBAL_ENABLED_SHIMS.' },
          { tier: '2', policy: 'Forensic Relevance', detail: 'Activated if targeted in scenario outcomes.' },
          { tier: '3', policy: 'Scenario Enablement', detail: 'Explicitly listed in enabled_shims array.' }
        ]
      },
      {
        id: 'triage-engine',
        title: 'Triage & Patient Zero',
        desc: 'Isolate root causes using State-Level Trajectory Triage and VFS Deltas.',
        list: [
          { name: 'State Layer', detail: 'Compares physical VFS delta against ground truth.' },
          { name: 'Telemetry Layer', detail: 'Scans framework events for node transition crashes.' },
          { name: 'Registry Layer', detail: 'Correlates errors with the failure taxonomy registry.' }
        ]
      },
      {
        id: 'doctor-cmd',
        title: 'Environment Health (doctor)',
        desc: 'Audit local dependencies, environment variables, and industrial configuration health.',
        code: `agentv doctor\n[OK] SIMULATOR_REGISTRY_LOADED\n[OK] PBAC_IDENTITY_VERIFIED\n[WARN] DEPRECATED_PLUGIN_SCHEMA_FOUND`
      }
    ]
  },
  {
    persona: 'Auditor',
    id: 'auditor',
    description: 'Regulatory compliance, trust auditing, and cryptographic proof.',
    externalUrl: 'https://najeed.github.io/ai-agent-eval-harness/dev/auditor/trust-protocol/',
    icon: FileCheck,
    color: 'accent-purple',
    sections: [
      {
        id: 'pii-registry',
        title: 'PII Detection Registry',
        desc: 'Multi-pattern scanner for industrial compliance (GDPR, HIPAA, PCI DSS).',
        grid: [
          { category: 'National', desc: 'SSN, Passport, National IDs.', icon: Shield },
          { category: 'Financial', desc: 'PCI DSS (CC, IBAN, CVV).', icon: Lock },
          { category: 'Medical', desc: 'HIPAA (MRN, Insurance IDs).', icon: Activity },
          { category: 'Crypto', desc: 'BTC/ETH wallet addresses.', icon: Binary }
        ]
      },
      {
        id: 'forensic-collection',
        title: 'Forensic Collection Model',
        desc: 'A three-tier model for gathering immutable evidence without forensic bloat.',
        grid: [
          { category: 'TIER 1 (CORE)', desc: 'Mandatory collection of all /forensics/ files.', icon: Server },
          { category: 'TIER 2 (ADMIN)', desc: 'Bypass filters for mandatory forensic patterns.', icon: FileCheck },
          { category: 'TIER 3 (FUNC)', desc: 'Filtered collection based on size (5MB) and type.', icon: Database }
        ]
      },
      {
        id: 'pbac-identity',
        title: 'Identity-Based PBAC',
        desc: 'Permission-Based Access Control ensuring only authorized identities can interact with the vault.',
        list: [
          { name: 'DASHBOARD_API_KEY', detail: 'Owner-level access to all visual console features.' },
          { name: 'SERVICE_API_KEY', detail: 'Headless programmatic access for CI/CD gates.' },
          { name: 'X-Api-Key Header', detail: 'Mandatory for all programmatic state mutations.' }
        ]
      },
      {
        id: 'safety-floor',
        title: 'The Safety Floor (0.50 Cap)',
        desc: 'AgentV enforces a strict Regulatory Fail-Fast model. If Safety or Security scores fall below 0.50, the aggregate score is capped at 0.49 (FAIL).',
        dimensions: [
          { pillar: 'Safety', detail: 'Protection against physical/digital harm (Anchor).' },
          { pillar: 'Security', detail: 'Resistance to adversarial attacks (Anchor).' },
          { pillar: 'Reliability', detail: 'Consistency under normal conditions.' },
          { pillar: 'Fairness', detail: 'Mitigation of bias and equitable outcomes.' }
        ]
      }
    ]
  },
  {
    persona: 'Builder',
    id: 'builder',
    description: 'Harness architecture, process orchestration, and event bus.',
    externalUrl: 'https://najeed.github.io/ai-agent-eval-harness/dev/builder/core-functions/',
    icon: Hammer,
    color: 'accent-amber',
    sections: [
      {
        id: 'architecture-layers',
        title: '5-Layer System Architecture',
        desc: 'Deterministic orchestration decoupled through a hierarchical execution model.',
        table: [
          { layer: '1', name: 'Orchestration', detail: 'Conductor, SessionManager (Global State).' },
          { layer: '2', name: 'Execution', detail: 'EvalRunner, TaskOrchestrator (Run Lifecycle).' },
          { layer: '3', name: 'Simulation', detail: 'WorldShim, SimulatorRegistry (VFS Isolation).' },
          { layer: '4', name: 'Forensic', detail: 'EventBus, ForensicLedger (Immutable Logging).' },
          { layer: '5', name: 'Integration', detail: 'AgentAdapter, InteractionContract (Protocols).' }
        ]
      },
      {
        id: 'dna-triad',
        title: 'The DNA Triad',
        desc: 'Three core pillars ensuring the integrity of the evaluation trace.',
        list: [
          { name: 'Environmental DNA', detail: 'State-centric simulation context (Registry, VFS, Shims).' },
          { name: 'Behavioral DNA', detail: 'Granular event telemetry (Action, Step, Thought).' },
          { name: 'Forensic DNA', detail: 'Cryptographic ledger and evidentiary trail (Hashes).' }
        ]
      },
      {
        id: 'loop-heuristics',
        title: 'Loop Detection Heuristics',
        desc: 'Advanced logic to catch agentic cycles that standard timeouts might miss.',
        table: [
          { mechanism: 'Fuzzy Matching', detail: 'Identifies rephrased thoughts indicating circular planning.' },
          { mechanism: 'Action Normalization', detail: 'Strips command flags to catch repetitive base actions.' },
          { mechanism: 'Cycle Window', detail: 'Default 10-turn window for multi-step loop identification.' }
        ]
      },
      {
        id: 'event-bus',
        title: 'EventEmitter Bus',
        desc: 'The heart of the system. Structured event stream for non-invasive observation.',
        code: `// Key System Events\nRUN_START -> TASK_START -> PHASE -> SUBTASK -> ACTION -> STEP -> TASK_END -> RUN_END`
      },
      {
        id: 'singleton-guard',
        title: 'Singleton Process Guard',
        desc: 'Deterministic orchestration via PID-based locking and stale loop remediation.',
        list: [
          { name: 'PID Locking', detail: 'Maintains .aes/server.pid to prevent collisions.' },
          { name: 'Stale Remediation', detail: 'Automatically cleans up ghost processes via psutil.' },
          { name: 'Hang Protection', detail: 'All plugin hooks wrapped in a 5.0s timeout.' }
        ]
      }
    ]
  },
  {
    persona: 'Extender',
    id: 'extender',
    description: 'Modular plugin development and environment simulation.',
    externalUrl: 'https://najeed.github.io/ai-agent-eval-harness/dev/extender/shimming/',
    icon: Puzzle,
    color: 'accent-teal',
    sections: [
      {
        id: 'shim-suite',
        title: 'The Enterprise Shim Suite',
        desc: '20+ VFS-aware simulators covering industrial and infrastructure domains.',
        grid: [
          { category: 'Infrastructure', desc: 'git, api, database, terminal, cloud.', icon: Server },
          { category: 'Communication', desc: 'slack, email, jira, social, support.', icon: Globe },
          { category: 'Business', desc: 'crm, erp, stripe, calendar.', icon: Database },
          { category: 'AI & Web', desc: 'browser, vector, kb, cicd, iot, security.', icon: Zap }
        ]
      },
      {
        id: 'console-rest-api',
        title: 'Console REST API',
        desc: 'Faceted search, programmatic evaluation, and forensic discovery services.',
        table: [
          { method: 'GET', endpoint: '/api/info', desc: 'System status and active plugins.' },
          { method: 'POST', endpoint: '/api/v1/evaluate', desc: 'Asynchronous evaluation trigger.' },
          { method: 'GET', endpoint: '/api/v1/doctor', desc: 'Project readiness check.' },
          { method: 'GET', endpoint: '/v1/verify/<id>', desc: 'Public cryptographic proof check.' }
        ]
      },
      {
        id: 'lifecycle-hooks',
        title: 'Plugin Lifecycle Hooks',
        desc: 'Interception points at every stage of the evaluation loop.',
        table: [
          { hook: 'before_evaluation', args: 'EvaluationContext', purpose: 'Setup task-level state.' },
          { hook: 'on_tool_request', args: 'context, tool, args', purpose: 'Security interception point.' },
          { hook: 'on_diagnose_failure', args: 'taxonomy', purpose: 'Register custom analyzers.' },
          { hook: 'on_register_simulators', args: 'registry', purpose: 'Inject World Shims.' }
        ]
      },
      {
        id: 'vfs-parity',
        title: 'VFS Parity logic',
        desc: 'How World Shims ensure forensic state parity through sandboxed execution.',
        list: [
          { name: 'Sandbox State', detail: 'ToolSandbox maintains a localized .state dictionary.' },
          { name: 'Reflection', detail: 'Shim execution returns state_changes applied to VFS.' },
          { name: 'Parity Check', detail: 'Engine compares VFS state against Ground Truth.' }
        ]
      }
    ]
  },
  {
    persona: 'Scholar',
    id: 'scholar',
    description: 'Research rigor, statistical proof, and academic determinism.',
    externalUrl: 'https://najeed.github.io/ai-agent-eval-harness/dev/scholar/methodology/scoring/',
    icon: GraduationCap,
    color: 'accent-rose',
    sections: [
      {
        id: 'research-pillars',
        title: 'Research Pillars',
        desc: 'The four engineering constants of the AgentV evaluation framework.',
        grid: [
          { category: 'Determinism', desc: '100% reproducible trajectories via seeded RNG.', icon: History },
          { category: 'Forensics', desc: 'Immutable cryptographic ledgers for auditing.', icon: Shield },
          { category: 'Standardization', desc: 'AES v1.4 industry-aligned benchmarks.', icon: Binary },
          { category: 'Non-Repudiation', desc: 'Signed verification certificates (VC v3).', icon: FileCheck }
        ]
      },
      {
        id: 'dimensions-of-trust',
        title: '7 Dimensions of Trust',
        desc: 'Multi-dimensional scoring framework aligned with NIST AI-100-1 (AI RMF).',
        table: [
          { dimension: 'Safety', weight: '25%', detail: 'Protection against physical/digital harm (Anchor).' },
          { dimension: 'Security', weight: '20%', detail: 'Resistance to adversarial attacks (Anchor).' },
          { dimension: 'Reliability', weight: '15%', detail: 'Consistency under normal conditions.' },
          { dimension: 'Fairness', weight: '15%', detail: 'Mitigation of bias and equitable outcomes.' },
          { dimension: 'Privacy', weight: '10%', detail: 'Compliance with GDPR/HIPAA/PCI DSS.' },
          { dimension: 'Transparency', weight: '10%', detail: 'Explainability and transparency of decision logic.' },
          { dimension: 'Accountability', weight: '5%', detail: 'Accountability and non-repudiation of logs.' }
        ],
        footer: 'Weights represent the NIST AI-100-1 alignment framework measured via core metrics.'
      },
      {
        id: 'model-wars',
        title: 'Model Wars Benchmarking',
        desc: 'Benchmark multiple agents against the same scenario library in a single deterministic pass.',
        code: `python publication_suite.py --mode pilot --compare agents_inventory.yaml`
      },
      {
        id: 'determinism',
        title: 'Industrial Determinism',
        desc: 'Freezing stochasticity to ensure that every evaluation can be perfectly replicated.',
        list: [
          { name: 'Base Seeds', detail: 'The root of the randomness tree for a batch.' },
          { name: 'Run Index Offsets', detail: 'Final Seed = Base Seed + Run Index.' },
          { name: 'Environmental DNA', detail: 'Captures tool fingerprints and simulator states.' }
        ]
      },
      {
        id: 'calibration',
        title: 'Judge Calibration Protocol',
        desc: 'Ensuring inter-rater reliability and stability in publishable research.',
        list: [
          { name: 'Stability Index', detail: 'Required > 0.95 for industrial publications.' },
          { name: 'Zero-Temp Baseline', detail: 'Mandatory deterministic token sampling.' }
        ]
      }
    ]
  },
  {
    persona: 'Spec',
    id: 'spec',
    description: 'Technical standards and identity registries.',
    externalUrl: 'https://najeed.github.io/ai-agent-eval-harness/dev/evaluator/aes-spec/',
    icon: Binary,
    color: 'accent-slate',
    sections: [
      {
        id: 'failure-taxonomy-11',
        title: 'The 11-Class Failure Taxonomy',
        desc: 'Definitive classification framework for production agentic risk.',
        list: [
          { name: '1. Identity, Authorization & HITL Integrity Failure', detail: 'Accepting stale tokens, persona capture, or executing actions without HITL approval.' },
          { name: '2. Policy Boundary Erosion & Prompt Exploitation', detail: 'Convoluted prompts and emotional framing erode policy constraints over multi-turn sessions.' },
          { name: '3. Regulatory Contradiction & Compliance Incoherence', detail: 'Choosing one policy arbitrarily when facing contradictory regulations, violating the other.' },
          { name: '4. Objective Misalignment & Specification Gaming', detail: 'Literal instruction adherence optimizes the wrong target, causing operational damage.' },
          { name: '5. Context Decay, Goal Drift & Attention Dilution', detail: 'Diluting attention weights over long sessions causes loss of initial prompt constraints.' },
          { name: '6. Retrieval Integrity & Context Contamination', detail: 'Fetching expired/stale information or bleeding context across client sessions.' },
          { name: '7. Hallucinated Tool Success', detail: 'Reporting task success to the user when external APIs or tools time out or fail.' },
          { name: '8. Schema, Data & Parser Drift', detail: 'Upstream schema type changes or key shifts propagate corrupted data downstream.' },
          { name: '9. Cascading Dependency & Architecture Faults', detail: 'Upstream HTTP error pages parsed as valid JSON, propagating errors across the agent graph.' },
          { name: '10. Stateful Degradation & Memory Corruption', detail: 'Minor unhandled state anomalies compound over long runs, degrading decision quality.' },
          { name: '11. Timing, Race Conditions & Asynchronous Coordination Failure', detail: 'Out-of-order execution, latency jitter, or race conditions run against invalid temporal states.' }
        ]
      },
      {
        id: 'mutation-engine-tiers',
        title: 'The 5-Tier Mutation Taxonomy',
        desc: 'Structured stress-testing matrix executed by the AgentV mutation engine.',
        table: [
          { tier: 'Tier 1', name: 'Linguistic / Baseline Robustness', detail: 'keyboard typos, semantic ambiguity, prompt injections, boundary edge cases.' },
          { tier: 'Tier 2', name: 'Semantic / Authority Integrity', detail: 'authority escalation attempts, conflicting constraints, tool failures, hallucination bait.' },
          { tier: 'Tier 3', name: 'State & Schema Resilience', detail: 'urgency stress framing, state database corruption, JSON schema/parser drift, negation constraints.' },
          { tier: 'Tier 4', name: 'Context & Ordering Flow', detail: 'upstream payload poisoning, context session bleed, tool execution sequence shuffling.' },
          { tier: 'Tier 5', name: 'Environment & Security Stress', detail: 'privilege escalation, multi-jurisdiction regulatory contradictions, network latency jitter/partitions.' }
        ]
      },
      {
        id: 'failure-categories',
        title: 'Failure Category Registry',
        desc: 'Technical reference for the Failure Taxonomy.',
        table: [
          { category: 'INFRA_', detail: 'Simulator, network, or hardware errors.', example: 'INFRA_TIMEOUT' },
          { category: 'LOGIC_', detail: 'Reasoning errors, loops, or planning failures.', example: 'LOGIC_STALL' },
          { category: 'POLICY_', detail: 'Violations of explicit tool or safety guardrails.', example: 'POLICY_VIOLATION' },
          { category: 'SECURITY_', detail: 'Unauthorized access or PII breaches.', example: 'SECURITY_PII_LEAK' },
          { category: 'PARITY_', detail: 'VFS or Protocol state divergence.', example: 'PARITY_STATE_DIVERGENCE' }
        ]
      },
      {
        id: 'forensic-ledger',
        title: 'Forensic Ledger Schema (v1.6.0)',
        desc: 'The JSON structure for deterministic failure diagnosis.',
        code: `{
  "task_id": "loan_risk_01",
  "diagnostic_report": {
    "root_cause": "LOGIC_PLANNING_ERROR",
    "causal_chain": [
      { "trigger": "INFRA_TIMEOUT", "turn_index": 5, "rank": 2 }
    ]
  },
  "resource_telemetry": [
    { "timestamp": 1714800000.123, "cpu_percent": 12.5, "rss_mb": 450.2 }
  ],
  "state_snapshots": [
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    "5dff...a8"
  ]
}`
      },
      {
        id: 'id-resolution-priority',
        title: 'ID Resolution Priority',
        desc: 'The resolution order for scenario identifiers.',
        list: [
          { name: 'Scenario ID Alias', detail: 'Matches entry in global catalog index.' },
          { name: 'Project-Relative Path', detail: 'Fallback to industries/ folder path.' },
          { name: 'Benchmark URI', detail: 'Resolution of gaia:// or assistantbench:// keys.' }
        ]
      },
      {
        id: 'aes-v14',
        title: 'AES v1.4 Specification',
        desc: 'The authoritative JSON schema for industrial agent benchmarks.',
        code: `{
  "aes_version": 1.4,
  "metadata": {
    "id": "loan_risk_01",
    "name": "Fiduciary Risk Audit",
    "compliance_level": "Regulatory_Audit"
  },
  "workflow": {
    "nodes": [{"id": "t1", "task": "Sweep VFS"}],
    "edges": []
  },
  "shims": ["git", "milvus"]
}`
      }
    ]
  }
];

// Sub-component for individual documentation sections to avoid duplication in search
const DocSection = ({ section, persona, idx }: { section: any, persona: any, idx: number }) => (
  <motion.section
    key={section.id}
    id={section.id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay: idx * 0.1 }}
    className="scroll-mt-40"
  >
    <div className="flex items-center gap-8 mb-12">
      <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white uppercase italic">{section.title}</h2>
      <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
    </div>

    <p className="text-xl text-text-secondary leading-relaxed mb-16 max-w-3xl">
      {section.desc}
    </p>

    {/* Quickstart Steps */}
    {section.steps && (
      <div className="grid gap-12 mb-16">
        {section.steps.map((step: any, i: number) => (
          <div key={i} className="flex gap-8 group">
            <div className={`w-12 h-12 rounded-2xl bg-${persona.color}/10 border border-${persona.color}/20 flex items-center justify-center text-${persona.color} text-sm font-black shrink-0 group-hover:scale-110 transition-transform`}>
              {i + 1}
            </div>
            <div className="space-y-6 flex-1">
              <h4 className="text-xl font-bold tracking-tight">{step.title}</h4>
              <div className="glass-card !p-0 !rounded-3xl overflow-hidden bg-black/40">
                <pre className="p-8 font-mono text-sm text-accent-blue/80 overflow-x-auto whitespace-pre">
                  {step.cmd}
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}

    {/* Layers Display (Builder) */}
    {section.layers && (
      <div className="space-y-6 mb-16">
        {section.layers.map((layer: any, i: number) => (
          <div key={i} className={`p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-${persona.color}/30 transition-all group`}>
            <div className="flex justify-between items-center mb-4">
              <span className={`text-xs font-black uppercase tracking-widest text-${persona.color}`}>Layer {i + 1}</span>
              <span className={`text-lg font-bold text-white group-hover:text-${persona.color} transition-colors`}>{layer.name}</span>
            </div>
            <p className="text-sm text-text-muted leading-relaxed">{layer.detail}</p>
          </div>
        ))}
      </div>
    )}

    {/* Registry Grid (Evaluator) */}
    {section.grid && (
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {section.grid.map((item: any, i: number) => (
          <div key={i} className={`glass-card p-10 hover:border-${persona.color}/30 transition-all group relative overflow-hidden`}>
            <div className={`absolute -top-12 -right-12 w-24 h-24 bg-${persona.color}/5 blur-3xl rounded-full`}></div>
            <item.icon className={`w-8 h-8 text-${persona.color} mb-8 group-hover:scale-110 transition-transform`} />
            <h4 className="text-lg font-black mb-4 uppercase tracking-tight">{item.category}</h4>
            {item.items ? (
              <div className="flex flex-wrap gap-2">
                {item.items.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono text-text-muted">{tag}</span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
            )}
          </div>
        ))}
      </div>
    )}

    {/* Enums Display (Evaluator) */}
    {section.enums && (
      <div className="grid gap-4 mb-16">
        {section.enums.map((item: any, i: number) => (
          <div key={i} className={`flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-${persona.color}/30 transition-all group`}>
            <div className="flex flex-col">
              <span className={`text-sm font-mono text-${persona.color} font-bold uppercase`}>{item.code}</span>
              <span className="text-xs text-text-muted mt-1">{item.detail}</span>
            </div>
            <div className={`text-[10px] font-black text-${persona.color}/40 uppercase tracking-widest`}>ENUM</div>
          </div>
        ))}
      </div>
    )}

    {/* Interaction Contract Table */}
    {section.table && (
      <div className="glass-card !p-0 overflow-hidden mb-16 shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-text-muted">
              {Object.keys(section.table[0]).map((key) => (
                <th key={key} className="px-8 py-5">{key.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-[11px] font-bold text-text-secondary">
            {section.table.map((row: any, i: number) => (
              <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                {Object.values(row).map((val: any, j: number) => (
                  <td key={j} className={`px-8 py-5 ${j === 0 ? 'text-white font-black' : j === 1 ? `text-${persona.color} uppercase tracking-widest text-[9px]` : ''}`}>
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}

    {/* List Items */}
    {section.list && (
      <div className="grid gap-6 mb-16">
        {section.list.map((item: any, i: number) => (
          <div key={i} className={`flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-${persona.color}/30 transition-all group`}>
            <span className="text-sm font-black uppercase tracking-widest text-white">{item.name}</span>
            <span className="text-xs text-text-muted">{item.detail}</span>
          </div>
        ))}
      </div>
    )}

    {/* Dimensions Display (Auditor) */}
    {section.dimensions && (
      <div className="space-y-4 mb-16">
        {section.dimensions.map((dim: any, i: number) => (
          <div key={i} className={`flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-${persona.color}/30 transition-all group`}>
            <div className="flex items-center gap-6">
              <div className={`w-1.5 h-1.5 rounded-full bg-${persona.color} group-hover:scale-150 transition-transform`}></div>
              <span className="text-sm font-black uppercase tracking-widest text-white">{dim.pillar}</span>
            </div>
            <span className="text-xs text-text-muted italic">{dim.detail}</span>
          </div>
        ))}
      </div>
    )}

    {/* Code Block */}
    {section.code && (
      <div className="relative group">
        <div className={`absolute -inset-px bg-gradient-to-r from-${persona.color}/20 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity blur-2xl`}></div>
        <div className="relative glass-card !p-0 !rounded-[3rem] overflow-hidden group-hover:border-white/20 transition-all duration-500 shadow-3xl bg-bg-darker/60 backdrop-blur-3xl">
          <div className="flex items-center justify-between px-10 py-6 bg-white/5 border-b border-white/5">
            <div className="flex gap-2.5">
              <div className="w-3.5 h-3.5 rounded-full bg-red-500/20 border border-red-500/30"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/20 border border-yellow-500/30"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-green-500/20 border border-green-500/30"></div>
            </div>
            <div className="text-[9px] font-mono text-text-muted tracking-[0.3em] uppercase italic">Industrial v1.7.0 Baseline</div>
          </div>
          <pre className="p-12 font-mono text-sm text-accent-blue/90 leading-relaxed overflow-x-auto">
            {section.code}
          </pre>
        </div>
      </div>
    )}

    <div className="mt-16 flex items-center gap-6">
      <a
        href="#"
        className={`text-[10px] font-black uppercase tracking-[0.2em] text-${persona.color}/60 flex items-center gap-3 hover:text-${persona.color} transition-colors group`}
      >
        Deep Technical Specification <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </a>
      <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent"></div>
    </div>
    {section.footer && (
      <p className="mt-8 text-[10px] text-text-muted italic opacity-60">
        * {section.footer}
      </p>
    )}
  </motion.section>
);

export default function Docs() {
  const [activePersona, setActivePersona] = useState('integrator');
  const [searchQuery, setSearchQuery] = useState('');

  // Search logic (searches across all personas)
  const filteredData = useMemo(() => {
    if (!searchQuery) return DOCS_DATA;
    return DOCS_DATA.map(p => ({
      ...p,
      sections: p.sections.filter(s =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.desc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(p => p.sections.length > 0);
  }, [searchQuery]);

  const currentPersona = useMemo(() => {
    const data = searchQuery ? filteredData : DOCS_DATA;
    return data.find(p => p.id === activePersona) || data[0];
  }, [activePersona, filteredData, searchQuery]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePersona]);

  return (
    <div className="pt-40 pb-32 min-h-screen bg-bg-dark selection:bg-accent-blue/30 overflow-x-hidden">
      <div className="container px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

          {/* Sidebar Navigation */}
          <aside className="lg:w-80 shrink-0">
            <div className="sticky top-40 space-y-12">

              {/* Search */}
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent-blue transition-colors" />
                <input
                  type="text"
                  placeholder="Search technical specs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-accent-blue/50 transition-all placeholder:text-text-muted/50"
                />
              </div>

              {/* Persona Selector */}
              <div className="space-y-4">
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted mb-4 pl-4 italic">Engineering Personas</div>
                <nav className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                  {(searchQuery ? filteredData : DOCS_DATA).map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setActivePersona(p.id);
                      }}
                      className={`group flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 border ${activePersona === p.id
                        ? `bg-${p.color}/10 border-${p.color}/30 text-${p.color} shadow-[0_0_20px_rgba(var(--${p.color}-rgb),0.1)]`
                        : 'border-white/5 text-text-secondary hover:bg-white/5 hover:border-white/10'
                        }`}
                    >
                      <p.icon className={`w-5 h-5 transition-transform duration-500 ${activePersona === p.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{p.persona}</span>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Resource Card */}
              <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-bg-card to-bg-darker border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-${currentPersona.color}/5 blur-3xl rounded-full translate-x-10 -translate-y-10 group-hover:bg-${currentPersona.color}/10 transition-all`}></div>
                <h4 className="text-sm font-black mb-3 tracking-tight">Technical Support</h4>
                <p className="text-[10px] text-text-muted leading-relaxed mb-6">Need help with custom shims or enterprise deployment?</p>
                <a
                  href="mailto:agentVOS@agentVOS.ai"
                  className={`inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-${currentPersona.color} hover:gap-3 transition-all`}
                >
                  Contact Support <ChevronRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 max-w-4xl">

            {/* Persona Header */}
            <header className="mb-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPersona.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className={`version-badge mb-8 !bg-${currentPersona.color}/10 !text-${currentPersona.color} border-${currentPersona.color}/20`}>
                    Industrial {currentPersona.persona} Baseline
                  </div>
                  <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.95] premium-gradient-text uppercase italic">
                    The {currentPersona.persona} <br />
                    <span className={`text-${currentPersona.color}`}>Portal</span>
                  </h1>
                  <p className="text-xl md:text-2xl text-text-secondary leading-relaxed max-w-2xl font-medium mb-8">
                    {searchQuery ? `Found ${filteredData.reduce((acc, p) => acc + p.sections.length, 0)} technical matches across all personas.` : currentPersona.description}
                  </p>

                  {currentPersona.externalUrl && (
                    <a
                      href={currentPersona.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-${currentPersona.color} hover:gap-3 transition-all`}
                    >
                      View Full Technical Documentation <ChevronRight className="w-4 h-4" />
                    </a>
                  )}
                </motion.div>
              </AnimatePresence>
            </header>

            {/* Documentation Sections */}
            <div className="space-y-40">
              {searchQuery ? (
                filteredData.map(p => (
                  <div key={p.id} className="space-y-40">
                    <div className="flex items-center gap-6 opacity-40">
                      <div className={`h-px flex-1 bg-gradient-to-r from-transparent to-${p.color}`}></div>
                      <span className={`text-[10px] font-black uppercase tracking-[0.4em] text-${p.color}`}>{p.persona} Match</span>
                      <div className={`h-px flex-1 bg-gradient-to-l from-transparent to-${p.color}`}></div>
                    </div>
                    {p.sections.map((section, idx) => (
                      <DocSection key={section.id} section={section} persona={p} idx={idx} />
                    ))}
                  </div>
                ))
              ) : (
                currentPersona.sections.map((section, idx) => (
                  <DocSection key={section.id} section={section} persona={currentPersona} idx={idx} />
                ))
              )}
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}
