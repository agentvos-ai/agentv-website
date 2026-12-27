import { ShieldCheck, Lock, Globe, FileText, UserCheck, Zap } from 'lucide-react';

const EnterpriseTrust = () => {
  const cards = [
    { icon: ShieldCheck, title: "NIST AI-100-1", desc: "Fully aligned with the US AI Safety Institute standards." },
    { icon: Lock, title: "WORM Logging", desc: "Write-Once-Read-Many immutable audit trails for every agent action." },
    { icon: Globe, title: "GDPR / HIPAA", desc: "PII Redaction Pods and data residency as standard." },
    { icon: FileText, title: "AES v1.4", desc: "Hardened industrial-grade specification for high-stakes audits." },
    { icon: UserCheck, title: "SSO / RBAC", desc: "Enterprise-wide access control and team management." },
    { icon: Zap, title: "Private VPC", desc: "Dedicated, air-gapped clusters for sensitive operations." }
  ];

  return (
    <section id="security" className="bg-bg-dark border-t border-glass-border">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Enterprise Grade</h2>
            <p className="text-text-secondary text-lg">
              Trusted by the world's leading AI engineering teams for mission-critical infrastructure.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-surface p-4 rounded-xl border border-glass-border">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-bg-dark bg-accent-blue/20 flex items-center justify-center text-xs font-bold">
                  U{i}
                </div>
              ))}
            </div>
            <span className="text-sm font-medium">Joined by 500+ teams</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <div key={i} className="glass p-8 rounded-xl hover:bg-surface/50 transition-colors">
              <card.icon className="w-8 h-8 text-accent-purple mb-6" />
              <h3 className="font-bold mb-2">{card.title}</h3>
              <p className="text-text-muted text-xs leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnterpriseTrust;
