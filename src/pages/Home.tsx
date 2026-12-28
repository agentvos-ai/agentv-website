import React, { useEffect } from 'react';
import { Hero } from '../components/marketing/Hero';
import { TrustStrip } from '../components/marketing/TrustStrip';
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
      window.scrollTo(0, 0);
      document.title = 'AgentV | Enterprise AI Verification & Release Assurance';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans">
      {/* 1. Deep Navy Hero */}
      <Hero />

      {/* 2. White: Ecosystem & Partner Programs */}
      <TrustStrip />

      {/* 3. Deep Navy: Live Control Plane Screenshot Preview */}
      <section className="bg-surface-navy text-white py-14 lg:py-16 border-b border-border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider">
                Product Walkthrough
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                See the Control Plane verify outcomes and seal evidence
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Explore unretouched captures from the AgentV Visual Console—covering fleet PBAC governance, Tri-DNA state inspection, and the FIPS 204 PQC Certificate Vault.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="/platform#product-tour"
                  className="px-5 py-2.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-xs font-semibold hover:bg-white transition-colors"
                >
                  Take the 6-step product tour →
                </a>
                <a
                  href="/resources#sample-certificate"
                  className="px-5 py-2.5 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-white hover:bg-surface-navy-overlay text-xs font-medium transition-colors"
                >
                  Verify sample signature
                </a>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="/platform#product-tour"
                className="group rounded-xl border border-border-navy-strong bg-[#070E1D] overflow-hidden shadow-xl block"
              >
                <img
                  src="/images/tour/01-control-plane-overview.png"
                  alt="AgentV Agent Registry Manager console capture"
                  className="w-full h-auto object-cover group-hover:opacity-90 transition-opacity"
                  loading="lazy"
                />
                <div className="px-3.5 py-2 bg-surface-navy-raised border-t border-border-navy flex items-center justify-between text-[11px] font-mono text-slate-300">
                  <span>01 · Agent Registry &amp; PBAC</span>
                  <span className="text-brand-emerald-bright">View →</span>
                </div>
              </a>
              <a
                href="/platform#product-tour"
                className="group rounded-xl border border-border-navy-strong bg-[#070E1D] overflow-hidden shadow-xl block"
              >
                <img
                  src="/images/tour/05-signed-evidence.png"
                  alt="AgentV Certificate Vault console capture"
                  className="w-full h-auto object-cover group-hover:opacity-90 transition-opacity"
                  loading="lazy"
                />
                <div className="px-3.5 py-2 bg-surface-navy-raised border-t border-border-navy flex items-center justify-between text-[11px] font-mono text-slate-300">
                  <span>05 · FIPS 204 Certificate Vault</span>
                  <span className="text-brand-emerald-bright">View →</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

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
