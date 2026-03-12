import { Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo-premium.png';
import Newsletter from '../ui/Newsletter';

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
                <img src={logo} alt="AgentEval Logo" className="w-10 h-10 object-contain" />
              </div>
              <span className="text-2xl font-bold tracking-tighter">
                Agent<span className="text-accent-green">Eval</span>
              </span>
            </Link>
            <p className="text-text-secondary max-w-sm mb-10 text-base leading-relaxed">
              The operational standard for multi-agent reliability. Open core, enterprise ready, and built for the future of autonomous systems.
            </p>
            <div className="flex gap-5">
              {[
                { Icon: Github, href: "https://github.com/najeed/ai-agent-eval-harness" },
                { Icon: Twitter, href: "#" },
                { Icon: Linkedin, href: "#" }
              ].map(({ Icon, href }, i) => (
                <a 
                  key={i} 
                  href={href}
                  target={href !== "#" ? "_blank" : undefined}
                  rel={href !== "#" ? "noopener noreferrer" : undefined}
                  className="w-11 h-11 glass flex items-center justify-center rounded-xl hover:text-accent-green hover:border-accent-green/50 transition-all hover:-translate-y-1"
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
                { name: 'Pricing', path: '/pricing' },
                { name: 'Insights', path: '/insights' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-text-muted hover:text-accent-green transition-colors flex items-center gap-2">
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
                { name: 'Blog', path: '/blog' },
                { name: 'Careers', path: '/company' },
                { name: 'Contact', path: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-text-muted hover:text-accent-green transition-colors">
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
            &copy; 2026 AgentEval. Reimagining AI Reliability.
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 group">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
              </span>
              <span className="text-[10px] text-text-muted uppercase font-bold tracking-widest group-hover:text-white transition-colors">System Operational</span>
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-text-muted hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-text-muted hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
