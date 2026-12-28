import React, { useEffect } from 'react';

export const Privacy: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | Privacy Policy';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="font-mono text-xs font-semibold text-brand-emerald uppercase tracking-wider">
          Legal &amp; Privacy
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-ink-primary">Privacy Policy</h1>
        <p className="text-sm text-ink-muted font-mono">Last updated: December 28, 2026</p>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-ink-primary">1. Data We Collect &amp; Purposes</h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            AgentV, Inc. collects only the contact details you voluntarily submit through demo, briefing, and newsletter forms (name, work email, organization, role, and workflow notes) to respond to enterprise inquiries and deliver requested briefings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-ink-primary">2. Consent-Gated Telemetry &amp; Cookies</h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Strictly necessary state is used for site security and consent preferences. Optional analytics (PostHog in cookieless memory-persistence mode with input masking, Umami, Plausible, Google Analytics 4, and Microsoft Clarity, when configured) and experiment cookies are disabled by default and load only after you grant explicit consent. You may withdraw or update consent at any time via <strong>Cookie Preferences</strong> in the footer.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-ink-primary">3. Infrastructure &amp; Sub-Processors</h2>
          <ul className="list-disc pl-5 text-sm sm:text-base text-ink-secondary space-y-1">
            <li><strong>Netlify:</strong> Static hosting, edge security headers, and serverless form submission routing.</li>
            <li><strong>Airtable:</strong> Enterprise inquiry, newsletter, and briefing lead storage via server-side API.</li>
            <li><strong>Cal.com:</strong> Optional self-service demo scheduling when you book a 30-minute call.</li>
          </ul>
          <p className="text-sm text-ink-secondary leading-relaxed pt-1">
            We never sell personal data or use your submissions to train third-party foundation models.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-ink-primary">4. Retention &amp; Contact</h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Inquiry and newsletter records are retained only as long as necessary for business communication or until you request deletion. To request access, correction, or deletion of your data, contact{' '}
            <a href="mailto:agentvos@agentvos.ai?subject=Privacy%20Inquiry" className="text-brand-emerald font-semibold hover:underline">
              agentvos@agentvos.ai
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
