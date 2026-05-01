import { motion } from 'framer-motion';

const Privacy = () => {
  return (
    <div className="pt-40 pb-32 min-h-screen bg-bg-dark selection:bg-accent-blue/30">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="version-badge mb-8">Compliance Documentation</div>
          <h1 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter premium-gradient-text">Privacy Policy</h1>
          
          <div className="prose prose-invert max-w-none space-y-12 text-text-secondary leading-relaxed font-medium">
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight italic">1. Data Collection & Forensic DNA</h2>
              <p>
                AgentV is designed with industrial privacy at its core. When utilizing our evaluation harness, local forensic data (Environmental and Behavioral DNA) remains within your infrastructure. We only collect anonymized telemetry if explicitly enabled for benchmark calibration.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight italic">2. Identity-Based PBAC</h2>
              <p>
                Access to evaluation vaults and cryptographic proofs is governed by our Identity-Based Permission-Based Access Control (PBAC). We do not share your model weights or proprietary scenario logic with third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight italic">3. Industrial Compliance</h2>
              <p>
                Our platform is aligned with GDPR, HIPAA, and NIST AI-100-1 standards. We utilize multi-pattern PII scanners to ensure that sensitive information is neutralized before forensic archival.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight italic">4. Retention Policy</h2>
              <p>
                Audit logs and verification certificates are retained for 7 years to support long-term regulatory compliance, unless a deletion request is initiated via our Enterprise Control Plane.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
