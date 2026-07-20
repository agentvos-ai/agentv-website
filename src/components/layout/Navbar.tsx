import { useState, useEffect } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';
import { GithubIcon as Github } from '../../lib/BrandIcons';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/logo-premium.png';
import BookDemoModal from '../ui/BookDemoModal';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when location changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Simulate Run', path: '/#demo-sandbox' },
    { name: 'Solution', path: '/solution' },
    //  { name: 'Webinars', path: '/webinars' },
    //  { name: 'Docs', path: '/docs' },
    //  { name: 'Pricing', path: '/pricing' },
    { name: 'Intelligence Hub', path: '/insights' },
    { name: 'Contact', path: '/contact' },
    { name: 'Book Demo', path: '/book-demo' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled || isMenuOpen
          ? 'py-4 bg-bg-dark/60 backdrop-blur-2xl border-b border-white/5 shadow-2xl'
          : 'py-8 bg-transparent'
          }`}
      >
        <div className="container flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="relative">
              <div className="absolute inset-0 bg-accent-neon blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <img src={logo} alt="AgentV Logo" className="w-12 h-12 object-contain relative" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter leading-none">
                Agent<span className="dot">V</span>
              </span>
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-text-muted mt-1.5">Core v1.6.0</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-12 text-xs font-black uppercase tracking-[0.2em] text-text-secondary">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`transition-all hover:text-white relative group ${location.pathname === item.path ? 'text-accent-neon' : ''}`}
              >
                {item.name}
                <span className={`absolute -bottom-2 left-0 h-[2px] bg-accent-neon transition-all duration-500 ${location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/najeed/ai-agent-eval-harness"
              className="text-text-muted hover:text-white transition-colors hidden xl:block"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
            </a>
            <div className="flex items-center gap-4">
              <Link to="/docs" className="btn btn-primary !px-6 !py-3 !text-[10px]">
                Get Started <ChevronRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-text-secondary hover:text-white transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`lg:hidden fixed inset-x-0 top-[calc(100%-1px)] bg-bg-dark/95 backdrop-blur-2xl border-b border-white/10 transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-[80vh] opacity-100 py-8' : 'max-h-0 opacity-0 py-0'
            }`}
        >
          <div className="container flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-lg font-medium transition-colors ${location.pathname === item.path ? 'text-accent-neon' : 'text-text-secondary'
                    }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="h-px bg-white/5 w-full"></div>

            <div className="flex flex-col gap-4">
              <Link
                to="/book-demo"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 text-white font-medium group"
              >
                Book a Demo
                <ChevronRight className="w-5 h-5 text-accent-neon group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="https://github.com/najeed/ai-agent-eval-harness"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 text-text-secondary"
              >
                <Github className="w-5 h-5" />
                <span>Star on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
      <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </>
  );
};

export default Navbar;
