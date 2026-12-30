import React, { useEffect } from 'react';
import { Hero } from '../components/marketing/Hero';
import { TrustStrip } from '../components/marketing/TrustStrip';
import { ProductVideoShowcase } from '../components/marketing/ProductVideoShowcase';
import { EconomicBottleneck } from '../components/marketing/EconomicBottleneck';
import { ControlPlaneOverview } from '../components/marketing/ControlPlaneOverview';
import { BuyerPersonaMatrix } from '../components/marketing/BuyerPersonaMatrix';
import { RiskMonitorFeed } from '../components/marketing/RiskMonitorFeed';

const INDUSTRY_CARDS = [
  {
    tag: 'Healthcare: Providers & Payers',
    title: 'Prior authorization, claims adjudication & PHI handling',
    description:
      'Verify FHIR prior-authorization payloads, longitudinal EHR parity, and clinician oversight tokens ahead of CMS-0057-F timelines.',
    href: '/industries/healthcare',
  },
  {
    tag: 'Insurance',
    title: 'Claims processing, underwriting & delegated authority',
    description:
      'Stress-test claims and underwriting agents against policy bounds, fraud-escalation rules, and NAIC Model Bulletin (Dec. 2023) governance expectations.',
    href: '/industries/insurance',
  },
  {
    tag: 'Banking & Financial Services',
    title: 'KYC/AML, payment processing, lending & dispute resolution',
    description:
      'Enforce transaction integrity, FINRA 3110/4511 supervisory trails, and ECOA adverse-action controls before production release.',
    href: '/industries/financial-services',
  },
  {
    tag: 'Telecom',
    title: 'Service provisioning, billing & network operations',
    description:
      'Prevent unauthorized provisioning mutations, silent billing credit divergence, and TCPA/FCC consent violations in customer automation.',
    href: '/industries/telecom',
  },
  {
    tag: 'Critical Infrastructure',
    title: 'Configuration change & grid automation verification',
    description:
      'Verify automated dispatch and switching workflows against NERC CIP-010-4 configuration-change controls.',
    href: '/industries/critical-infrastructure',
  },
  {
    tag: 'Public Sector',
    title: 'Benefits eligibility, permitting, resident casework & public records',
    description:
      'Verify caseworker oversight, FOIA/FOI privacy redaction, and accurate case-system updates before deploying public-service agents.',
    href: '/industries/public-sector',
  },
] as const;

export const Home: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.title = 'AgentV | Enterprise AI Verification & Release Assurance';
      if (window.location.hash) {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans">
      {/* 1. Deep Navy Hero */}
      <Hero />

      {/* 2. White: Ecosystem & Partner Programs */}
      <TrustStrip />

      {/* 2b. Off-White: Flagship Case Study Banner */}
      <section className="bg-surface-muted border-y border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-brand-emerald font-mono text-[11px] font-semibold uppercase tracking-wider">
                Flagship Case Study · Financial Services
              </span>
              <span className="text-sm sm:text-base font-bold text-ink-primary tracking-tight">
                When an AI agent says the wire is complete, is the money really where it should be?
              </span>
            </div>
            <p className="text-xs sm:text-sm text-ink-secondary">
              7 silent failures exposed across 22 trials—including a $25,000 sanctions-control breach and duplicate debits missed by response-only checks.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/documents/cs1-financial-services-case-study.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-brand-emerald transition-colors"
            >
              <span>Read case study</span>
              <span>→</span>
            </a>
            <a
              href="/resources"
              className="text-xs font-semibold text-ink-secondary hover:text-brand-emerald transition-colors"
            >
              All case studies
            </a>
          </div>
        </div>
      </section>

      {/* 3. Deep Navy: 30-Second Product Video Showcase */}
      <ProductVideoShowcase />

      {/* 4. Off-White: Category Distinction (Evaluation vs Observability vs Independent Verification) */}
      <EconomicBottleneck />

      {/* 5. White: Six Capability Pillars */}
      <ControlPlaneOverview />

      {/* 6. Off-White: Interactive Enterprise Stakeholder Selector */}
      <BuyerPersonaMatrix />

      {/* 6. White: Six Regulated Industry Verticals */}
      <section className="bg-white text-ink-primary py-14 lg:py-16 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-surface-muted border border-border-light text-brand-emerald font-mono text-xs font-semibold uppercase tracking-wider mb-4">
              Industry Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary leading-tight mb-4">
              Engineered for high-consequence, state-changing workflows
            </h2>
            <p className="text-base text-ink-secondary leading-relaxed">
              Prioritizing regulated enterprise workflows where silent state divergence creates financial, clinical, or statutory exposure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_CARDS.map((card) => (
              <div
                key={card.tag}
                className="bg-surface-muted border border-border-light rounded-xl p-6 flex flex-col justify-between hover:border-border-light-strong transition-colors"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-emerald bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 mb-4 inline-block">
                    {card.tag}
                  </span>
                  <h3 className="text-lg font-bold text-ink-primary mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>
                <a
                  href={card.href}
                  className="text-xs font-semibold text-ink-primary hover:text-brand-emerald transition-colors inline-flex items-center gap-1"
                >
                  <span>Explore {card.tag.split(':')[0]}</span>
                  <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Off-White: Open-Core Packaging Preview (Runtime vs Control Plane) */}
      <section className="bg-surface-muted text-ink-primary py-14 lg:py-16 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-border-light text-brand-blue font-mono text-xs font-semibold uppercase tracking-wider mb-4">
              Open-Core Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary leading-tight mb-4">
              Open-source verification runtime. Enterprise release control plane.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white border border-border-light rounded-2xl p-7 shadow-sm flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-semibold text-ink-secondary bg-surface-subtle px-2.5 py-1 rounded border border-border-light uppercase">
                  Open Source (Apache 2.0)
                </span>
                <h3 className="text-2xl font-bold text-ink-primary mt-4 mb-1">AgentV Runtime</h3>
                <p className="text-sm text-ink-muted mb-5">
                  Verification execution foundation for developers and engineering teams.
                </p>
                <ul className="space-y-2 text-sm text-ink-secondary mb-6">
                  <li>· Scenario authoring &amp; evaluation execution</li>
                  <li>· Independent state verification</li>
                  <li>· Isolated sandbox environments &amp; adversarial stress testing</li>
                  <li>· Visual Console for local inspection</li>
                </ul>
              </div>
              <a
                href="https://github.com/najeed/ai-agent-eval-harness"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-border-light-strong bg-white text-ink-primary text-sm font-semibold hover:bg-surface-muted transition-colors"
              >
                Explore GitHub →
              </a>
            </div>

            <div className="bg-surface-navy text-white border border-surface-navy rounded-2xl p-7 shadow-md flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-semibold text-brand-emerald-bright bg-surface-navy-raised px-2.5 py-1 rounded border border-border-navy uppercase">
                  Enterprise
                </span>
                <h3 className="text-2xl font-bold text-white mt-4 mb-1">AgentV Control Plane</h3>
                <p className="text-sm text-slate-300 mb-5">
                  Organization-wide release assurance for enterprise AI and risk teams.
                </p>
                <ul className="space-y-2 text-sm text-slate-200 mb-6">
                  <li>· Agent version governance &amp; CI/CD release gates</li>
                  <li>· Enterprise stress-testing &amp; perturbation campaigns</li>
                  <li>· Compliance automation &amp; GRC delivery</li>
                  <li>· Cryptographic audit vault, identity &amp; tenant isolation</li>
                </ul>
              </div>
              <a
                href="/book-demo"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
              >
                Contact sales →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. White: Intelligence Hub */}
      <RiskMonitorFeed />

      {/* 9. Deep Navy: Final Conversion CTA */}
      <section className="bg-surface-navy text-white py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-4">
            Verify before you deploy. Scale AI with evidence.
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Schedule a technical architecture review focused on your agent workflows, release criteria, and compliance requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/book-demo"
              className="px-7 py-3.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-sm font-semibold hover:bg-white transition-colors"
            >
              Request enterprise demo
            </a>
            <a
              href="/resources#sample-certificate"
              className="px-7 py-3.5 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-white hover:bg-surface-navy-overlay text-sm font-medium transition-colors"
            >
              View verification report
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
