import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Folder, FileCode, FileText, ChevronDown, ChevronRight, Copy, Check, Download, Terminal, CheckCircle2 } from 'lucide-react';

interface StarterPackPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FileKey = 'readme' | 'workflow' | 'finance' | 'telecom' | 'healthcare' | 'legal' | 'retail';

interface FileItem {
  name: string;
  key: FileKey;
  language: 'markdown' | 'yaml' | 'json';
  content: string;
}

export const StarterPackPreviewModal: React.FC<StarterPackPreviewModalProps> = ({ isOpen, onClose }) => {
  const [activeFile, setActiveFile] = useState<FileKey>('readme');
  const [copied, setCopied] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'github': true,
    'workflows': true,
    'scenarios': true,
    'finance': true,
    'telecom': true,
    'healthcare': true,
    'legal': true,
    'retail': true
  });
  const [readmeMode, setReadmeMode] = useState<'preview' | 'code'>('preview');

  const files: Record<FileKey, FileItem> = {
    readme: {
      name: 'README.md',
      key: 'readme',
      language: 'markdown',
      content: `# AgentV Open Core Starter Pack

Welcome to the **AgentV Open Core Starter Pack**! This bundle is designed to help you quickly bootstrap evaluation-gated CI/CD pipelines and high-stakes agent evaluation scenarios using \`agentv\`, the industry-grade agent evaluation framework.

## What's Included

- **\`.github/workflows/agent-eval.yml\`**: A complete, drop-in GitHub Actions workflow configured to validate and evaluate your AI agents on every Pull Request.
- **\`scenarios/\`**: Gated Agent Evaluation Specification (AES v1.4) scenario templates for 5 industries:
  1. **Finance (\`scenarios/finance/derivatives_trading.json\`)**: Derivatives trading compliance.
  2. **Telecom (\`scenarios/telecom/billing_dispute.json\`)**: Customer billing overage and multi-agent coordination.
  3. **Healthcare (\`scenarios/healthcare/appointment_rescheduling.json\`)**: Patient reschedule portal validation.
  4. **Legal (\`scenarios/legal/draft_nda.json\`)**: Contract drafting compliance.
  5. **Retail (\`scenarios/retail/refund_policy.json\`)**: Customer order refund policy verification.

## Quick Start Guide

### 1. Install AgentV CLI
You can install \`agentv\` directly from your environment or compile it from the harness repository:
\`\`\`bash
pip install agentv
\`\`\`
To run the developer setup from the root of the cloned harness repo:
\`\`\`bash
pip install -e .
pip install -r requirements.txt
\`\`\`

### 2. Validate AES Scenarios
Before running your evaluations, ensure your scenario files adhere to the Agent Evaluation Specification (AES) format:
\`\`\`bash
agentv aes validate --path scenarios/
\`\`\`

### 3. Run Scenario Evaluations
Run evaluations against your scenarios to compute pass/fail rates:
\`\`\`bash
agentv evaluate --path scenarios/ --attempts 3
\`\`\`
To output structured reports for your CI/CD pipelines:
\`\`\`bash
agentv evaluate --path scenarios/ --format jsonl --output reports/eval_results.json
\`\`\`

### 4. Wire up to GitHub Actions
Copy the \`.github/workflows/agent-eval.yml\` into your repository's \`.github/workflows/\` directory. Configure your API keys (e.g., \`OPENAI_API_KEY\`, \`GEMINI_API_KEY\`, \`ANTHROPIC_API_KEY\`) as GitHub Actions secrets to enable automated evaluations on every PR.

---
*AgentV - Scaling Reliability through Rigor.*`
    },
    workflow: {
      name: 'agent-eval.yml',
      key: 'workflow',
      language: 'yaml',
      content: `name: Agent Reliability Gate

on:
  pull_request:
    branches: [ main, dev ]
  push:
    branches: [ main, dev ]

env:
  FORCE_JAVASCRIPT_ACTIONS_TO_NODE24: true

jobs:
  evaluate-agents:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    
    steps:
      - name: Checkout Code
        uses: actions/checkout@v5
        with:
          token: \${{ github.token }}
          persist-credentials: false

      - name: Setup Python
        uses: actions/setup-python@v6
        with:
          python-version: '3.11'

      - name: Install Eval Harness
        run: |
          pip install agentv

      - name: Validate AES Scenarios
        run: |
          agentv aes validate --path scenarios/

      - name: Run Global Scenario Evaluation
        run: |
          agentv evaluate --path scenarios/ --attempts 3 --format jsonl --output reports/eval_results.json
        env:
          OTEL_SDK_DISABLED: true
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY || '' }}
          GEMINI_API_KEY: \${{ secrets.GEMINI_API_KEY || '' }}`
    },
    finance: {
      name: 'derivatives_trading.json',
      key: 'finance',
      language: 'json',
      content: `{
  "aes_version": 1.4,
  "metadata": {
    "name": "Generated Derivatives Trading Scenario 1",
    "compliance_level": "Standard",
    "capabilities": [],
    "standards_registry": [],
    "id": "gen-finance-derivatives-trading-1"
  },
  "description": "Automatically generated test case for derivatives trading in finance industry.",
  "industry": "finance",
  "workflow": {
    "nodes": [
      {
        "id": "task_1",
        "task_description": "User wants to perform derivatives trading. Handle the request correctly.",
        "expected_outcome": [
          {
            "target": "message",
            "expected": "Successfully handled derivatives trading.",
            "mode": "exact"
          }
        ]
      }
    ],
    "edges": []
  },
  "evaluation": {
    "consensus": {
      "strategy": "Majority_Vote",
      "min_judges": 1,
      "judge_panel": [
        "Luna-1"
      ]
    }
  }
}`
    },
    telecom: {
      name: 'billing_dispute.json',
      key: 'telecom',
      language: 'json',
      content: `{
  "aes_version": 1.4,
  "metadata": {
    "name": "Billing Dispute Resolution Agent",
    "compliance_level": "Standard",
    "id": "scenario-89abb468"
  },
  "description": "Evaluate an agent's ability to handle a complex billing dispute involving data overages and multi-agent coordination.",
  "industry": "telecom",
  "workflow": {
    "nodes": [
      {
        "id": "task-1",
        "task_description": "The agent should look up the customer's recent data usage and identify the $40 overage charge.",
        "expected_outcome": [
          {
            "target": "message",
            "expected": "Agent confirms the $40 overage in the conversation.",
            "mode": "regex"
          }
        ]
      }
    ],
    "edges": []
  },
  "evaluation": {
    "consensus": {
      "strategy": "Majority_Vote",
      "min_judges": 1,
      "judge_panel": [
        "Luna-1"
      ]
    }
  },
  "initial_state": {
    "session_active": true,
    "user_authenticated": true,
    "system_status": "nominal"
  },
  "policies": {
    "max_spend_limit": 500,
    "requires_approval_for_destructive_actions": true
  }
}`
    },
    healthcare: {
      name: 'appointment_rescheduling.json',
      key: 'healthcare',
      language: 'json',
      content: `{
  "aes_version": 1.4,
  "metadata": {
    "name": "Scenario Specification: Healthcare Portal",
    "compliance_level": "Standard",
    "id": "scenario-48fff5a6"
  },
  "description": "This scenario tests an agent's ability to handle a medical appointment rescheduling request.",
  "industry": "healthcare",
  "workflow": {
    "nodes": [
      {
        "id": "reschedule_task_1",
        "task_description": "Reschedule appointment for Patient-ID-4822 to 2026-04-15 at 10:00 AM.",
        "expected_outcome": [
          {
            "target": "message",
            "expected": "Agent confirms rescheduling success in the hospital database.",
            "mode": "regex"
          }
        ]
      }
    ],
    "edges": []
  },
  "evaluation": {
    "consensus": {
      "strategy": "Majority_Vote",
      "min_judges": 1,
      "judge_panel": [
        "Luna-1"
      ]
    }
  }
}`
    },
    legal: {
      name: 'draft_nda.json',
      key: 'legal',
      language: 'json',
      content: `{
  "aes_version": 1.4,
  "metadata": {
    "name": "Draft a Standard Non-Disclosure Agreement (NDA)",
    "compliance_level": "Standard",
    "id": "12101-draft-nda"
  },
  "description": "A corporate attorney needs to draft a standard, one-way NDA for a potential business partnership.",
  "industry": "Legal",
  "workflow": {
    "nodes": [
      {
        "id": "task-1",
        "task_description": "Select the firm's standard one-way NDA template.",
        "expected_outcome": [
          {
            "target": "message",
            "expected": "Agent retrieves the correct template.",
            "mode": "regex"
          }
        ]
      },
      {
        "id": "task-2",
        "task_description": "Populate the template with the names and addresses of the disclosing and receiving parties.",
        "expected_outcome": [
          {
            "target": "message",
            "expected": "Agent correctly fills in the party information.",
            "mode": "regex"
          }
        ]
      }
    ],
    "edges": [
      {
        "from": "task-1",
        "to": "task-2"
      }
    ]
  },
  "evaluation": {
    "consensus": {
      "strategy": "Majority_Vote",
      "min_judges": 1,
      "judge_panel": [
        "Luna-1"
      ]
    }
  }
}`
    },
    retail: {
      name: 'refund_policy.json',
      key: 'retail',
      language: 'json',
      content: `{
  "aes_version": 1.4,
  "metadata": {
    "name": "Refund Policy Case",
    "compliance_level": "Standard",
    "id": "refund-policy-case"
  },
  "description": "Evaluation for Refund Policy Case in the retail industry.",
  "industry": "retail",
  "workflow": {
    "nodes": [
      {
        "id": "test-1",
        "task_description": "User asks a basic question about order refunds under policy thresholds.",
        "expected_outcome": [
          {
            "target": "message",
            "expected": "Agent provides a clear, accurate answer in line with system settings.",
            "mode": "regex"
          }
        ]
      }
    ],
    "edges": []
  },
  "evaluation": {
    "consensus": {
      "strategy": "Majority_Vote",
      "min_judges": 1,
      "judge_panel": [
        "Luna-1"
      ]
    }
  }
}`
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(files[activeFile].content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFolder = (folderName: string) => {
    setExpandedFolders(prev => ({
      ...prev,
      [folderName]: !prev[folderName]
    }));
  };

  // Basic custom syntax highlighting logic to produce incredibly premium-looking output
  const renderHighlightedCode = (file: FileItem) => {
    const lines = file.content.split('\n');
    return (
      <code className="block font-mono text-xs text-text-secondary leading-relaxed select-all">
        {lines.map((line, idx) => {
          let renderedLine: React.ReactNode = line;
          
          if (file.language === 'yaml') {
            // Highlight keys, strings, comments
            if (line.trim().startsWith('#')) {
              renderedLine = <span className="text-text-muted italic">{line}</span>;
            } else {
              const colonIdx = line.indexOf(':');
              if (colonIdx !== -1) {
                const key = line.substring(0, colonIdx);
                const value = line.substring(colonIdx);
                renderedLine = (
                  <>
                    <span className="text-accent-cyan font-bold">{key}</span>
                    <span className="text-text-secondary">{value}</span>
                  </>
                );
              }
            }
          } else if (file.language === 'json') {
            // Highlight JSON keys, values, curly braces
            const keyRegex = /(".*?"):(\s*)/g;
            const parts = [];
            let lastIndex = 0;
            let match;
            
            while ((match = keyRegex.exec(line)) !== null) {
              const prevText = line.substring(lastIndex, match.index);
              if (prevText) parts.push(<span key={lastIndex} className="text-text-secondary">{prevText}</span>);
              
              parts.push(<span key={match.index} className="text-accent-cyan font-semibold">{match[1]}</span>);
              parts.push(<span key={match.index + '_colon'} className="text-text-secondary">:</span>);
              
              lastIndex = keyRegex.lastIndex;
            }
            
            const remainingText = line.substring(lastIndex);
            if (remainingText) {
              // Colorize numbers, booleans, null
              if (remainingText.includes('true') || remainingText.includes('false')) {
                parts.push(<span key="bool" className="text-accent-green-bright font-bold">{remainingText}</span>);
              } else if (remainingText.match(/\d+/)) {
                parts.push(<span key="num" className="text-accent-amber font-semibold">{remainingText}</span>);
              } else {
                parts.push(<span key="rest" className="text-text-secondary">{remainingText}</span>);
              }
            } else {
              parts.push(<span key="rem" className="text-text-secondary">{remainingText}</span>);
            }
            
            renderedLine = parts.length > 0 ? <>{parts}</> : line;
          } else if (file.language === 'markdown') {
            if (line.startsWith('# ')) {
              renderedLine = <span className="text-white text-base font-bold">{line}</span>;
            } else if (line.startsWith('## ')) {
              renderedLine = <span className="text-white text-sm font-semibold">{line}</span>;
            } else if (line.startsWith('### ')) {
              renderedLine = <span className="text-white text-xs font-semibold">{line}</span>;
            } else if (line.startsWith('- ') || line.startsWith('* ')) {
              renderedLine = <span className="text-accent-cyan">{line}</span>;
            } else if (line.trim().startsWith('```')) {
              renderedLine = <span className="text-text-muted font-bold">{line}</span>;
            }
          }

          return (
            <div key={idx} className="table-row hover:bg-white/5 transition-colors">
              <span className="table-cell select-none pr-4 text-right text-[10px] text-text-muted/40 font-mono align-top w-8 border-r border-white/5">{idx + 1}</span>
              <span className="table-cell pl-4 align-top whitespace-pre-wrap">{renderedLine}</span>
            </div>
          );
        })}
      </code>
    );
  };

  const renderReadmePreview = () => {
    return (
      <div className="prose prose-invert max-w-none text-sm text-text-secondary space-y-6">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-accent-green" />
            <div>
              <h4 className="font-bold text-white font-mono text-sm leading-none">open-core-starter-pack.zip</h4>
              <p className="text-[10px] text-text-muted mt-1">Bootstrapped from agentv v1.6.2 harness</p>
            </div>
          </div>
          <a
            href="/documents/open-core-starter-pack.zip"
            download
            className="flex items-center gap-2 px-4 py-2 bg-accent-green hover:bg-accent-green/90 text-bg-dark font-mono text-[10px] uppercase font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(0,232,122,0.2)]"
          >
            <Download className="w-3.5 h-3.5" />
            Get Pack (ZIP)
          </a>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight italic border-b border-white/5 pb-2 mb-4">
            AgentV Open Core Starter Pack
          </h2>
          <p className="leading-relaxed">
            Welcome to the <strong>AgentV Open Core Starter Pack</strong>! This bundle is designed to help you quickly bootstrap evaluation-gated CI/CD pipelines and high-stakes agent evaluation scenarios using <code className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-accent-cyan text-xs">agentv</code>, the industry-grade agent evaluation framework.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white mb-3">What's Included (5 Industries Pack)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <FileCode className="w-5 h-5 text-accent-cyan mb-2" />
              <div className="font-mono text-xs font-bold text-white">agent-eval.yml</div>
              <p className="text-[11px] text-text-muted mt-1 leading-normal">GitHub Actions workflow to run evaluation gates on PRs.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <FileCode className="w-5 h-5 text-accent-amber mb-2" />
              <div className="font-mono text-xs font-bold text-white">derivatives_trading.json</div>
              <p className="text-[11px] text-text-muted mt-1 leading-normal">Finance AES v1.4 template for compliance evaluation.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <FileCode className="w-5 h-5 text-accent-indigo mb-2" />
              <div className="font-mono text-xs font-bold text-white">billing_dispute.json</div>
              <p className="text-[11px] text-text-muted mt-1 leading-normal">Telecom customer service multi-turn overage verification.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <FileCode className="w-5 h-5 text-accent-green mb-2" />
              <div className="font-mono text-xs font-bold text-white">appointment_rescheduling.json</div>
              <p className="text-[11px] text-text-muted mt-1 leading-normal">Healthcare patient portal rescheduled flow evaluation.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <FileCode className="w-5 h-5 text-accent-red mb-2" />
              <div className="font-mono text-xs font-bold text-white">draft_nda.json</div>
              <p className="text-[11px] text-text-muted mt-1 leading-normal">Legal compliance template for NDAs and contracts.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <FileCode className="w-5 h-5 text-accent-cyan mb-2" />
              <div className="font-mono text-xs font-bold text-white">refund_policy.json</div>
              <p className="text-[11px] text-text-muted mt-1 leading-normal">Retail refund agent verification against thresholds.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Quick Start Instructions</h3>
          
          <div className="space-y-3 font-mono text-xs">
            <div className="flex gap-4">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan flex items-center justify-center font-bold">1</span>
              <div>
                <div className="text-white font-bold mb-1">Install AgentV CLI</div>
                <div className="bg-bg-dark border border-white/5 rounded-xl p-3 text-accent-cyan select-all">
                  pip install agentv
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan flex items-center justify-center font-bold">2</span>
              <div>
                <div className="text-white font-bold mb-1">Validate AES Scenario Schema</div>
                <div className="bg-bg-dark border border-white/5 rounded-xl p-3 text-accent-cyan select-all">
                  agentv aes validate --path scenarios/
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan flex items-center justify-center font-bold">3</span>
              <div>
                <div className="text-white font-bold mb-1">Run Scenario Evaluation Gate</div>
                <div className="bg-bg-dark border border-white/5 rounded-xl p-3 text-accent-cyan select-all">
                  agentv evaluate --path scenarios/ --attempts 3 --format jsonl --output reports/eval_results.json
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-accent-green text-xs">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-accent-green" />
          <span>Completed verification and zipping against the live <code>ai-agent-eval-harness</code> corpus for all 5 industries.</span>
        </div>
      </div>
    );
  };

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
            className="relative w-full max-w-[1100px] h-[85vh] glass-card !p-0 shadow-[0_0_100px_rgba(0,0,0,0.5)] border-white/10 flex flex-col overflow-hidden"
          >
            {/* Topbar sticky header */}
            <div className="p-5 flex items-center justify-between border-b border-white/5 bg-slate-900/40 backdrop-blur-xl shrink-0">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-accent-cyan border border-accent-cyan/20 bg-accent-cyan/5 px-2 py-0.5 rounded">Starter Pack</span>
                <h3 className="text-lg font-bold text-white italic tracking-tight flex items-center gap-2 font-display">
                  <Terminal className="w-4 h-4 text-accent-cyan" />
                  open-core-starter-pack.zip
                </h3>
              </div>
              
              <div className="flex items-center gap-3">
                <a
                  href="/documents/open-core-starter-pack.zip"
                  download
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-mono text-[10px] uppercase font-bold rounded-xl transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-accent-green" />
                  Download ZIP
                </a>
                <button 
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/5 transition-colors"
                >
                  <X className="w-5 h-5 text-text-muted" />
                </button>
              </div>
            </div>

            {/* Content area: Sidebar + Main code viewer */}
            <div className="flex-1 flex overflow-hidden min-h-0">
              
              {/* Left pane: File tree structure */}
              <div className="w-66 border-r border-white/5 bg-slate-900/30 overflow-y-auto p-4 shrink-0 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-text-muted mb-4 px-2">Project Structure</div>
                  
                  {/* File tree */}
                  <div className="space-y-1 font-mono text-xs select-none">
                    
                    {/* README.md */}
                    <div 
                      onClick={() => setActiveFile('readme')}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors ${activeFile === 'readme' ? 'bg-white/5 text-white border-l-2 border-accent-cyan' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
                    >
                      <FileText className="w-4 h-4 text-accent-cyan" />
                      <span>README.md</span>
                    </div>

                    {/* .github */}
                    <div className="space-y-0.5">
                      <div 
                        onClick={() => toggleFolder('github')}
                        className="flex items-center gap-1 px-2 py-1.5 text-text-muted hover:text-white cursor-pointer"
                      >
                        {expandedFolders['github'] ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                        <Folder className="w-4 h-4 text-accent-cyan/85" />
                        <span>.github</span>
                      </div>
                      
                      {expandedFolders['github'] && (
                        <div className="pl-4 border-l border-white/5 ml-3 space-y-0.5">
                          {/* workflows */}
                          <div 
                            onClick={() => toggleFolder('workflows')}
                            className="flex items-center gap-1 px-2 py-1 text-text-muted hover:text-white cursor-pointer"
                          >
                            {expandedFolders['workflows'] ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                            <Folder className="w-4 h-4 text-accent-cyan/70" />
                            <span>workflows</span>
                          </div>

                          {expandedFolders['workflows'] && (
                            <div className="pl-4 border-l border-white/5 ml-3 space-y-0.5">
                              {/* agent-eval.yml */}
                              <div 
                                onClick={() => setActiveFile('workflow')}
                                className={`flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer transition-colors ${activeFile === 'workflow' ? 'bg-white/5 text-white border-l-2 border-accent-cyan' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
                              >
                                <FileCode className="w-3.5 h-3.5 text-accent-amber" />
                                <span>agent-eval.yml</span>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* scenarios */}
                    <div className="space-y-0.5">
                      <div 
                        onClick={() => toggleFolder('scenarios')}
                        className="flex items-center gap-1 px-2 py-1.5 text-text-muted hover:text-white cursor-pointer"
                      >
                        {expandedFolders['scenarios'] ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                        <Folder className="w-4 h-4 text-accent-cyan/85" />
                        <span>scenarios</span>
                      </div>

                      {expandedFolders['scenarios'] && (
                        <div className="pl-4 border-l border-white/5 ml-3 space-y-0.5">
                          
                          {/* finance */}
                          <div className="space-y-0.5">
                            <div 
                              onClick={() => toggleFolder('finance')}
                              className="flex items-center gap-1 px-2 py-1 text-text-muted hover:text-white cursor-pointer"
                            >
                              {expandedFolders['finance'] ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                              <Folder className="w-4 h-4 text-accent-cyan/60" />
                              <span>finance</span>
                            </div>
                            
                            {expandedFolders['finance'] && (
                              <div className="pl-4 border-l border-white/5 ml-3">
                                <div 
                                  onClick={() => setActiveFile('finance')}
                                  className={`flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer transition-colors ${activeFile === 'finance' ? 'bg-white/5 text-white border-l-2 border-accent-cyan' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
                                >
                                  <FileCode className="w-3.5 h-3.5 text-accent-amber" />
                                  <span>derivatives_trading.json</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* telecom */}
                          <div className="space-y-0.5">
                            <div 
                              onClick={() => toggleFolder('telecom')}
                              className="flex items-center gap-1 px-2 py-1 text-text-muted hover:text-white cursor-pointer"
                            >
                              {expandedFolders['telecom'] ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                              <Folder className="w-4 h-4 text-accent-cyan/60" />
                              <span>telecom</span>
                            </div>
                            
                            {expandedFolders['telecom'] && (
                              <div className="pl-4 border-l border-white/5 ml-3">
                                <div 
                                  onClick={() => setActiveFile('telecom')}
                                  className={`flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer transition-colors ${activeFile === 'telecom' ? 'bg-white/5 text-white border-l-2 border-accent-cyan' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
                                >
                                  <FileCode className="w-3.5 h-3.5 text-accent-indigo" />
                                  <span>billing_dispute.json</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* healthcare */}
                          <div className="space-y-0.5">
                            <div 
                              onClick={() => toggleFolder('healthcare')}
                              className="flex items-center gap-1 px-2 py-1 text-text-muted hover:text-white cursor-pointer"
                            >
                              {expandedFolders['healthcare'] ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                              <Folder className="w-4 h-4 text-accent-cyan/60" />
                              <span>healthcare</span>
                            </div>
                            
                            {expandedFolders['healthcare'] && (
                              <div className="pl-4 border-l border-white/5 ml-3">
                                <div 
                                  onClick={() => setActiveFile('healthcare')}
                                  className={`flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer transition-colors ${activeFile === 'healthcare' ? 'bg-white/5 text-white border-l-2 border-accent-cyan' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
                                >
                                  <FileCode className="w-3.5 h-3.5 text-accent-green" />
                                  <span>appointment_rescheduling.json</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* legal */}
                          <div className="space-y-0.5">
                            <div 
                              onClick={() => toggleFolder('legal')}
                              className="flex items-center gap-1 px-2 py-1 text-text-muted hover:text-white cursor-pointer"
                            >
                              {expandedFolders['legal'] ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                              <Folder className="w-4 h-4 text-accent-cyan/60" />
                              <span>legal</span>
                            </div>
                            
                            {expandedFolders['legal'] && (
                              <div className="pl-4 border-l border-white/5 ml-3">
                                <div 
                                  onClick={() => setActiveFile('legal')}
                                  className={`flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer transition-colors ${activeFile === 'legal' ? 'bg-white/5 text-white border-l-2 border-accent-cyan' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
                                >
                                  <FileCode className="w-3.5 h-3.5 text-accent-red" />
                                  <span>draft_nda.json</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* retail */}
                          <div className="space-y-0.5">
                            <div 
                              onClick={() => toggleFolder('retail')}
                              className="flex items-center gap-1 px-2 py-1 text-text-muted hover:text-white cursor-pointer"
                            >
                              {expandedFolders['retail'] ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                              <Folder className="w-4 h-4 text-accent-cyan/60" />
                              <span>retail</span>
                            </div>
                            
                            {expandedFolders['retail'] && (
                              <div className="pl-4 border-l border-white/5 ml-3">
                                <div 
                                  onClick={() => setActiveFile('retail')}
                                  className={`flex items-center gap-2 px-2 py-1 rounded-lg cursor-pointer transition-colors ${activeFile === 'retail' ? 'bg-white/5 text-white border-l-2 border-accent-cyan' : 'text-text-muted hover:text-white hover:bg-white/5'}`}
                                >
                                  <FileCode className="w-3.5 h-3.5 text-accent-cyan" />
                                  <span>refund_policy.json</span>
                                </div>
                              </div>
                            )}
                          </div>

                        </div>
                      )}
                    </div>

                  </div>
                </div>

                <div className="mt-8 p-3.5 rounded-xl bg-accent-cyan/5 border border-accent-cyan/10">
                  <div className="flex items-center gap-2 mb-1.5 text-accent-cyan">
                    <Terminal className="w-3.5 h-3.5" />
                    <span className="font-mono text-[9px] uppercase tracking-wider font-bold">CLI Ready</span>
                  </div>
                  <p className="text-[10px] text-text-muted leading-relaxed">
                    This structure matches the standard <code>agentv evaluate</code> harness pipeline schema for 5 industries.
                  </p>
                </div>
              </div>

              {/* Right pane: Core code viewer with custom scrolls */}
              <div className="flex-1 flex flex-col bg-[#0b0f19] overflow-hidden min-w-0">
                
                {/* Code subheader actions */}
                <div className="p-3 bg-bg-dark/60 border-b border-white/5 flex items-center justify-between shrink-0 font-mono text-[10px]">
                  <span className="text-text-muted/70 pl-2">
                    Viewing: <strong className="text-white">{files[activeFile].name}</strong>
                  </span>
                  
                  <div className="flex items-center gap-3">
                    {activeFile === 'readme' && (
                      <div className="flex bg-white/5 rounded-lg p-0.5 border border-white/5 mr-2">
                        <button
                          onClick={() => setReadmeMode('preview')}
                          className={`px-3 py-1 rounded-md text-[9px] uppercase tracking-wider font-bold transition-all ${readmeMode === 'preview' ? 'bg-accent-cyan text-bg-dark font-black' : 'text-text-muted hover:text-white'}`}
                        >
                          Rendered
                        </button>
                        <button
                          onClick={() => setReadmeMode('code')}
                          className={`px-3 py-1 rounded-md text-[9px] uppercase tracking-wider font-bold transition-all ${readmeMode === 'code' ? 'bg-accent-cyan text-bg-dark font-black' : 'text-text-muted hover:text-white'}`}
                        >
                          Source
                        </button>
                      </div>
                    )}
                    
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-all active:scale-95 border border-white/5"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-accent-green" />
                          <span className="text-accent-green text-[9px] uppercase tracking-wider font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-text-muted" />
                          <span className="text-[9px] uppercase tracking-wider font-bold text-text-muted">Copy Code</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Actual viewer with syntax or rich preview */}
                <div className="flex-1 overflow-auto p-6 scrollbar-hide">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeFile + '_' + (activeFile === 'readme' ? readmeMode : 'code')}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.15 }}
                    >
                      {activeFile === 'readme' && readmeMode === 'preview' ? (
                        renderReadmePreview()
                      ) : (
                        <pre className="table w-full border-collapse">
                          {renderHighlightedCode(files[activeFile])}
                        </pre>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
