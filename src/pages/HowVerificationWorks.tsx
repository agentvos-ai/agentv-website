import React, { useEffect } from 'react';
import { VerificationLoop } from '../components/marketing/VerificationLoop';
import { VerificationCertificate } from '../components/enterprise/VerificationCertificate';

export const HowVerificationWorks: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
      document.title = 'AgentV | The Verification Assurance Lifecycle';
    }
  }, []);

  return (
    <div className="bg-white text-ink-primary font-sans">
      <VerificationLoop />

      <section className="bg-surface-muted py-16 lg:py-24 border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VerificationCertificate />
        </div>
      </section>
    </div>
  );
};

export default HowVerificationWorks;
