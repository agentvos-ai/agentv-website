/**
 * AgentV Enterprise Verification & Release Assurance Platform
 * Central Navigation Registry (2027 Enterprise IA)
 *
 * 5 Top-Level Menus:
 * Platform | Solutions | Industries (5 Verticals) | Resources | Company
 */

export interface NavItemChild {
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly badge?: string;
  readonly isExternal?: boolean;
}

export interface NavSection {
  readonly id: string;
  readonly label: string;
  readonly href?: string;
  readonly description?: string;
  readonly children?: readonly NavItemChild[];
}

export const NAVIGATION_REGISTRY: readonly NavSection[] = [
  {
    id: 'platform',
    label: 'Platform',
    description: 'Verification Runtime & Enterprise Control Plane',
    children: [
      {
        title: 'Platform overview',
        description: 'Independent verification and release assurance architecture for enterprise AI agents.',
        href: '/platform',
      },
      {
        title: 'Verification Runtime',
        description: 'Open-source Apache 2.0 scenario authoring, state verification, and stress-testing suites.',
        href: '/platform#packaging',
        badge: 'Open Source',
      },
      {
        title: 'Enterprise Control Plane',
        description: 'Release gates, version governance, compliance automation, and audit vault.',
        href: '/platform#capabilities',
        badge: 'Enterprise',
      },
      {
        title: 'Integrations',
        description: 'GRC, observability, identity, infrastructure, incident management, and isolated enterprise sandboxes.',
        href: '/platform#connectors',
      },
      {
        title: 'Security & deployment',
        description: 'Enterprise Trust Center, cryptographic evidence, RBAC, and VPC deployment.',
        href: '/trust-security',
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    description: 'Pre-deployment assurance & governance',
    children: [
      {
        title: 'Pre-deployment verification',
        description: 'Verify downstream business outcomes before autonomous agents reach production.',
        href: '/solutions/production-readiness',
      },
      {
        title: 'Agent stress testing',
        description: 'Expose silent failures through adversarial, operational, and regulatory perturbations.',
        href: '/solutions/continuous-assurance',
      },
      {
        title: 'CI/CD release gating',
        description: 'Bind release approvals to specific agent versions and block failed criteria.',
        href: '/solutions/production-readiness#release-gating',
      },
      {
        title: 'Compliance assurance',
        description: 'Apply configurable compliance packs and deliver traceable evidence to GRC systems.',
        href: '/solutions/risk-compliance',
      },
      {
        title: 'Human oversight',
        description: 'Route high-consequence exceptions to structured human-in-the-loop approvals.',
        href: '/solutions/risk-compliance#human-oversight',
      },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    description: 'High-consequence, state-changing workflows',
    children: [
      {
        title: 'Healthcare: Providers & Payers',
        description: 'Prior authorization, claims adjudication, adverse determinations, and PHI handling.',
        href: '/industries/healthcare',
      },
      {
        title: 'Insurance',
        description: 'Claims processing, underwriting, fraud investigations, and delegated authority.',
        href: '/industries/insurance',
      },
      {
        title: 'Banking & financial services',
        description: 'KYC/AML, payment processing, lending, transaction integrity, and dispute resolution.',
        href: '/industries/financial-services',
      },
      {
        title: 'Telecom',
        description: 'Service provisioning, billing adjustments, network operations, and customer automation.',
        href: '/industries/telecom',
      },
      {
        title: 'Critical infrastructure',
        description: 'Configuration change verification and operational safety for energy and utilities.',
        href: '/industries/critical-infrastructure',
      },
      {
        title: 'Public sector',
        description: 'Benefits eligibility, permitting, resident casework, and public-records governance.',
        href: '/industries/public-sector',
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    description: 'Research, reports & developer docs',
    children: [
      {
        title: 'Research & insights',
        description: '2027 buyer guides, failure taxonomies, and enterprise AI Risk Monitor.',
        href: '/insights',
      },
      {
        title: 'Sample verification reports',
        description: 'Inspect signed cryptographic evidence bundles and release gate artifacts.',
        href: '/resources#sample-certificate',
      },
      {
        title: 'Collateral & briefs',
        description: 'Architecture references, regulatory control mappings, and executive decks.',
        href: '/resources',
      },
      {
        title: 'Documentation',
        description: 'CLI quickstart, scenario specification, and verification runtime guides.',
        href: '/docs',
      },
      {
        title: 'Open-source GitHub',
        description: 'Inspect the Apache 2.0 AgentV Runtime repository and stress-testing library.',
        href: 'https://github.com/najeed/ai-agent-eval-harness',
        isExternal: true,
        badge: 'Apache 2.0',
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    description: 'Organization, partners & advisory',
    children: [
      {
        title: 'About AgentV',
        description: 'Our mission, governance principles, and independent verification standard.',
        href: '/company',
      },
      {
        title: 'Partner ecosystem',
        description: 'Cloud programs, technology alliances, and institutional policy signatories.',
        href: '/partners',
      },
      {
        title: 'Request enterprise demo',
        description: 'Schedule an architecture review tailored to your agent workflows.',
        href: '/book-demo',
      },
    ],
  },
];
