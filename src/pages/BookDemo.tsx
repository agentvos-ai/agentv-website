import { motion } from 'framer-motion';
import { Calendar, Shield, Zap, Info } from 'lucide-react';
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function BookDemo() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ "namespace": "30min" });
      cal("ui", {
        "theme": "dark",
        "hideEventTypeDetails": false,
        "layout": "month_view",
      });
    })();
  }, []);

  return (
    <div className="pt-32 pb-20 min-h-screen bg-bg-dark">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-[10px] font-bold uppercase tracking-wider mb-6">
                <Calendar className="w-3 h-3" /> Technical Briefing
              </div>
              <h1 className="text-5xl font-bold tracking-tighter mb-6 leading-tight">
                Experience the <span className="premium-gradient-text">Future</span> of AI Verification.
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                Join our core engineering team for a technical deep-dive into the AgentV OS. We'll cover plugin architecture, trajectory signing, and automated compliance rubrics.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  { icon: Zap, title: "Custom Adapters", desc: "See how to attach AgentV to your specific model stack." },
                  { icon: Shield, title: "Enterprise Guardrails", desc: "Overview of WORM logs and PII redaction pods." },
                  { icon: Info, title: "Roadmap Alignment", desc: "Discuss custom feature requests for your enterprise use case." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-accent-blue/20 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-accent-blue" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-xs text-text-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-accent-green/5 border border-accent-green/10">
                <p className="text-sm text-accent-green leading-relaxed italic">
                  "AgentV OS is the first system that actually gives us cryptographic proof of agent reliability."
                  <span className="block not-italic font-bold mt-2">- Lead AI Engineer, Fortune 500</span>
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-card overflow-hidden min-h-[700px] border-accent-blue/30"
            >
              <Cal
                namespace="30min"
                calLink="najeed/30min"
                style={{ width: "100%", height: "100%", minHeight: "700px" }}
                config={{
                  "layout": "month_view",
                  "theme": "dark",
                  "colors": {
                    "background": "#020617",
                    "text": "#F8FAFC",
                    "primary": "#3B82F6",
                    "border": "#1E293B",
                  }
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
