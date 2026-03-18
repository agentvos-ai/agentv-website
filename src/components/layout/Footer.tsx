import { Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo-premium.png';
import Newsletter from '../ui/Newsletter';

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.006 14.006 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-bg-darker border-t border-white/5 py-24 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent-green/10 blur-[120px] rounded-full"></div>
      
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-5 md:col-span-6">
            <Link to="/" className="flex items-center gap-2 mb-8 group cursor-pointer">
              <div className="bg-transparent p-1.5 rounded-xl transition-transform group-hover:rotate-3 group-hover:scale-105">
                <img src={logo} alt="AgentEval Logo" className="w-10 h-10 object-contain invert opacity-80" />
              </div>
              <span className="text-2xl font-bold tracking-tighter">
                Agent<span className="text-accent-indigo">Eval</span>
              </span>
            </Link>
            <p className="text-text-secondary max-w-sm mb-10 text-base leading-relaxed">
              Verification as Code for autonomous agents. Independent audits, behavioral trust scores, and regulatory alignment.
            </p>
            <div className="flex gap-5">
              {[
                { Icon: Github, href: "https://github.com/najeed/ai-agent-eval-harness", hoverClass: "hover:text-white hover:border-white/50" },
                { Icon: Twitter, href: "https://x.com/agenteval_os", hoverClass: "hover:text-[#1DA1F2] hover:border-[#1DA1F2]/50" },
                { Icon: Linkedin, href: "https://linkedin.com/company/agenteval-os", hoverClass: "hover:text-[#0077b5] hover:border-[#0077b5]/50" },
                { Icon: DiscordIcon, href: "https://discord.gg/agenteval", hoverClass: "hover:text-[#5865F2] hover:border-[#5865F2]/50" }
              ].map(({ Icon, href, hoverClass }, i) => (
                <a 
                  key={i} 
                  href={href}
                  target={href !== "#" ? "_blank" : undefined}
                  rel={href !== "#" ? "noopener noreferrer" : undefined}
                  className={`w-11 h-11 glass flex items-center justify-center rounded-xl transition-all hover:-translate-y-1 ${hoverClass}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-2 md:col-span-3">
            <h4 className="font-bold mb-8 text-xs uppercase tracking-[0.2em] text-white">Platform</h4>
            <ul className="space-y-5 text-sm">
              {[
                { name: 'Solution', path: '/solution' },
                { name: 'Docs', path: '/docs' },
                { name: 'Security', path: '/solution#governance' },
                { name: 'Model Wars', path: '/model-wars' },
                { name: 'Pricing', path: '/pricing' },
                { name: 'Insights', path: '/insights' }
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.path} 
                    onClick={() => {
                      if (window.location.pathname === item.path) {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="text-text-muted hover:text-accent-indigo transition-colors flex items-center gap-2"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="lg:col-span-2 md:col-span-3 text-left">
            <h4 className="font-bold mb-8 text-xs uppercase tracking-[0.2em] text-white">Company</h4>
            <ul className="space-y-5 text-sm">
              {[
                { name: 'About Us', path: '/company' },
                { name: 'Webinars', path: '/webinars' },
                { name: 'Careers', path: '/company#careers' },
                { name: 'Contact', path: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.path} 
                    onClick={() => {
                      if (window.location.pathname === item.path) {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="text-text-muted hover:text-accent-indigo transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 md:col-span-12">
            <Newsletter />
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-sm text-text-muted font-mono">
            &copy; 2026 AgentEval. Support for EU AI Act & Audit-ready statements.
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 group">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-indigo opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-indigo"></span>
              </span>
              <span className="text-[10px] text-text-muted uppercase font-bold tracking-widest group-hover:text-white transition-colors">Audit Integrity Verified</span>
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
            <div className="flex gap-6 text-[10px] font-black uppercase tracking-[0.2em]">
              <Link to="/docs" className="text-text-muted hover:text-accent-indigo transition-colors">Privacy</Link>
              <Link to="/docs" className="text-text-muted hover:text-accent-indigo transition-colors whitespace-nowrap">EU AI Act Compliance</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
