export interface StandardsAffiliation {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly authority: string;
  readonly description: string;
  readonly href?: string;
  readonly linkLabel?: string;
  readonly secondaryHref?: string;
  readonly secondaryLabel?: string;
}

export const STANDARDS_AFFILIATIONS: readonly StandardsAffiliation[] = [
  {
    id: 'advanced_ai_society',
    name: 'Advanced AI Society',
    role: 'Founding Contributor',
    authority: 'Proof of Control · LF Decentralized Trust Member',
    description:
      'AgentV is a Founding Contributor to the Advanced AI Society (AAS) Proof of Control initiative. AAS is a member of Linux Foundation Decentralized Trust.',
    href: 'https://advancedaisociety.org/proof-of-control#founding-contributors',
    linkLabel: 'Verify contributor',
    secondaryHref: 'https://www.lfdecentralizedtrust.org/members',
    secondaryLabel: 'AAS on LFDT',
  },
  {
    id: 'eu_ai_pact',
    name: 'EU AI Pact Signatory',
    role: 'Official Policy Signatory',
    authority: 'European Commission DG CNECT',
    description:
      'Official voluntary commitment to advance trustworthy AI development and test risk-management practices ahead of the EU AI Act compliance timelines.',
  },
  {
    id: 'apply_ai_alliance',
    name: 'Futurium Apply AI Alliance',
    role: 'Accepted Community Member',
    authority: 'European Commission Stakeholder Forum',
    description:
      'Accepted into the Futurium Apply AI Alliance stakeholder working group contributing to industrial testing and runtime governance benchmarks.',
  },
];

export function getStandardsAffiliations(): readonly StandardsAffiliation[] {
  return STANDARDS_AFFILIATIONS;
}
