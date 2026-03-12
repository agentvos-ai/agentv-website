import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "What is Zero-Touch Evaluation?",
    answer: "Zero-Touch Evaluation is our proprietary protocol that allows for deterministic testing of agentic behavior without pre-written test cases. It uses formal logic to verify agent steps in real-time."
  },
  {
    question: "How does AgentEval handle multi-agent drift?",
    answer: "We monitor the interaction patterns between multiple agents. If the collective behavior deviates from defined safety or efficiency benchmarks, our system triggers an automated triage alert."
  },
  {
    question: "Is it compatible with custom LLMs?",
    answer: "Yes, AgentEval is LLM-agnostic. We provide SDKs for OpenAI, Anthropic, and local models like Llama 3 via Ollama or vLLM."
  },
  {
    question: "Do you offer on-premise deployment?",
    answer: "Our Enterprise tier supports full VPC deployment and air-gapped installations for maximum security and compliance."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="docs" className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Common Inquiries</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Everything you need to know about scaling reliable agentic systems.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="glass rounded-2xl overflow-hidden border border-white/5">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
            >
              <span className="text-lg font-semibold">{faq.question}</span>
              {openIndex === i ? (
                <Minus className="w-5 h-5 text-accent-green" />
              ) : (
                <Plus className="w-5 h-5 text-text-muted" />
              )}
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-8 pb-6 text-text-secondary leading-relaxed border-t border-white/5 pt-4">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
