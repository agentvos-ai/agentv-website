/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Zap, ChevronRight } from 'lucide-react';
import LeadCaptureModal from '../ui/LeadCaptureModal';
import MetricBar from '../ui/MetricBar';

class Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  canvasWidth: number;
  canvasHeight: number;

  constructor(width: number, height: number) {
    this.canvasWidth = width;
    this.canvasHeight = height;
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.size = Math.random() * 2 + 1;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x > this.canvasWidth) this.x = 0;
    if (this.x < 0) this.x = this.canvasWidth;
    if (this.y > this.canvasHeight) this.y = 0;
    if (this.y < 0) this.y = this.canvasHeight;
  }

  draw(context: CanvasRenderingContext2D) {
    context.fillStyle = 'rgba(0, 255, 148, 0.4)';
    context.beginPath();
    context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    context.fill();
  }
}

interface HeroProps {
  headline?: string;
  onCtaClick?: (ctaName: string) => void;
}

const Hero = ({ headline, onCtaClick }: HeroProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLeadOpen, setIsLeadOpen] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const particleCount = 40;
    let particles: Particle[] = [];

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas.width, canvas.height));
      }
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update();
        p.draw(ctx);
      });

      // Draw connections
      ctx.strokeStyle = 'rgba(0, 255, 148, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 opacity-40"
      />

      {/* Hero Content */}
      <div className="container relative z-10 grid md:grid-cols-2 items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="version-badge mb-8 animate-pulse-slow">
            <Zap className="w-3.5 h-3.5" /> Industrial Update v1.6.0
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.05] premium-gradient-text tracking-tighter">
            {headline || "Verification as Code: Unlock the ROI of Trustworthy AI."}
          </h1>

          <p className="text-xl md:text-2xl text-text-secondary mb-12 max-w-2xl leading-relaxed">
            Move AI agents from experimental demos to high-impact production. AgentV provides the evidence-driven trust layer needed to unlock massive agentic ROI.
          </p>

          <div className="flex flex-wrap gap-6 mb-16">
            <button
              onClick={() => {
                onCtaClick?.('Run Demo');
                const el = document.getElementById('demo-sandbox');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn btn-primary group"
            >
              Run the Demo 
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                onCtaClick?.('Install CLI');
                window.open('https://github.com/najeed/ai-agent-eval-harness', '_blank');
              }}
              className="btn btn-secondary"
            >
              <Terminal className="w-5 h-5" /> Install CLI
            </button>
          </div>

          <MetricBar />

          <div className="mt-12 flex items-center gap-6 text-sm text-text-muted">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse"></span>
              Open Core OSS Foundation
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse"></span>
              Enterprise-Grade Governance
            </div>
          </div>
        </motion.div>

        {/* Visual Element - Mock Dashboard or Hex Grid */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="hidden md:block relative"
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="glass-card !p-1 aspect-square max-w-lg mx-auto overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-accent-neon/5 group-hover:bg-accent-neon/10 transition-colors pointer-events-none"></div>
            {/* Mock UI visualization */}
            <div className="w-full h-full bg-bg-darker/80 rounded-[2rem] p-8 flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>
                <div className="text-[10px] font-mono text-text-muted tracking-widest uppercase">agentv-core-v1.6.0</div>
              </div>

              <div className="flex-1 space-y-6 font-mono text-xs overflow-hidden">
                <div className="flex gap-4">
                  <span className="text-text-muted shrink-0">[04:57:45]</span>
                  <span className="text-accent-blue font-bold">CORE_INIT</span>
                  <span className="text-text-secondary truncate">VFS mounted at /eval/sandbox...</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-text-muted shrink-0">[04:57:46]</span>
                  <span className="text-accent-purple font-bold">AGENT_INVOKE</span>
                  <span className="text-text-secondary truncate">Calling "MilvusSearch"</span>
                </div>
                <div className="flex gap-4 pl-6 border-l border-white/10">
                  <span className="text-text-muted shrink-0">{">>"}</span>
                  <span className="text-accent-neon">QUERY: "industrial_risk_baseline"</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-text-muted shrink-0">[04:57:48]</span>
                  <span className="text-accent-neon font-bold">TRUST_SCORE</span>
                  <span className="text-text-secondary">0.98 (Verified)</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-text-muted shrink-0">[04:57:50]</span>
                  <span className="text-accent-orange font-bold">POLICY_SCRUB</span>
                  <span className="text-text-secondary">Neutralizing 2 PII tokens...</span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 pt-6 border-t border-white/10">
                {[
                  { label: 'Latency', val: '142ms' },
                  { label: 'Trust', val: '98.2%' },
                  { label: 'Safety', val: 'PASS' },
                  { label: 'Risk', val: 'LOW' }
                ].map(item => (
                  <div key={item.label} className="flex flex-col items-center gap-1">
                    <div className="text-[8px] text-text-muted uppercase tracking-widest font-black">{item.label}</div>
                    <div className="text-xs font-bold text-white">{item.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Decorative Glows */}
          <div className="absolute -top-10 -right-10 w-80 h-80 bg-accent-indigo/10 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-accent-purple/10 blur-[120px] rounded-full pointer-events-none"></div>
        </motion.div>
      </div>

      <LeadCaptureModal
        isOpen={isLeadOpen}
        onClose={() => setIsLeadOpen(false)}
        assetTitle="AgentV Enterprise Ecosystem"
        assetType="Platform Access"
      />
    </section>
  );
};

export default Hero;
