import { GithubIcon as Github, TwitterIcon as Twitter, LinkedinIcon as Linkedin } from '../../lib/BrandIcons';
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
    <footer className="bg-bg-darker border-t border-white/5 pt-32 pb-20 relative">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-accent-blue/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-12 lg:col-span-3">
            <Link to="/" className="flex items-center gap-4 mb-8 group">
              <img src={logo} alt="AgentV Logo" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
              <span className="text-2xl font-black tracking-tighter">Agent<span className="dot">V</span></span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-10 max-w-sm font-medium">
              The industrial-grade verification OS for autonomous AI. Move from demos to high-impact ROI with the trust layer built for scale.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Github, href: "https://github.com/najeed/ai-agent-eval-harness" },
                { Icon: Twitter, href: "https://x.com/agentv_os" },
                { Icon: Linkedin, href: "https://linkedin.com/company/agentv-os" },
                { Icon: DiscordIcon, href: "https://discord.gg/agentv" }
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 border border-white/5 text-text-muted hover:text-white hover:border-white/20 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8 italic">Platform</h4>
            <ul className="space-y-4">
              {[
                { name: 'Solution', path: '/solution' },
                { name: 'Docs', path: '/docs' },
                { name: 'Model Wars', path: '/model-wars' },
                { name: 'Pricing', path: '/pricing' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm font-bold text-text-muted hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8 italic">Resources</h4>
            <ul className="space-y-4">
              {[
                { name: 'Insights', path: '/insights' },
                { name: 'Webinars', path: '/webinars' },
                { name: 'AES Spec', path: '/docs/aes-spec' },
                { name: 'Benchmarks', path: '/model-wars' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm font-bold text-text-muted hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8 italic">Company</h4>
            <ul className="space-y-4">
              {[
                { name: 'About Us', path: '/company' },
                { name: 'Contact', path: '/contact' },
                { name: 'Careers', path: '/careers' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm font-bold text-text-muted hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-12 lg:col-span-3">
            <Newsletter />
          </div>
        </div>


        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-black uppercase tracking-widest text-text-muted">
            © 2026 AgentV, Inc. All rights reserved. Core v1.6.0
          </p>
          <div className="flex gap-10">
            <Link to="/privacy" className="text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms" className="text-[10px] font-black uppercase tracking-widest text-text-muted hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
