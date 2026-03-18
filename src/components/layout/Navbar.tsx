import { useState, useEffect } from 'react';
import { ChevronRight, Github, Menu, X } from 'lucide-react';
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
    { name: 'Run Demo', path: '/#demo-sandbox' },
    { name: 'Model Wars', path: '/model-wars' },
    { name: 'Webinars', path: '/webinars' },
    { name: 'Docs', path: '/docs' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled || isMenuOpen
            ? 'py-3 bg-bg-dark/80 backdrop-blur-xl border-b border-white/10' 
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="container flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-transparent p-1.5 rounded-xl transition-transform group-hover:rotate-3 group-hover:scale-105">
              <img src={logo} alt="AgentEval Logo" className="w-10 h-10 object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tighter leading-none">
                Agent<span className="text-accent-indigo">Eval</span>
              </span>
              <span className="version-badge w-fit mt-1 border-accent-indigo/50 text-accent-indigo bg-accent-indigo/5">v1.1 Enterprise</span>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center gap-10 text-sm font-medium">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`transition-colors relative group ${
                  location.pathname === item.path ? 'text-accent-green' : 'text-text-secondary hover:text-accent-green'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-green transition-all group-hover:w-full ${
                  location.pathname === item.path ? 'w-full' : 'w-0'
                }`}></span>
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <a 
              href="https://github.com/najeed/ai-agent-eval-harness" 
              className="p-2 text-text-secondary hover:text-white transition-colors hidden sm:block"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
            </a>
            <Link 
              to="/book-demo"
              className="hidden sm:block text-sm font-semibold text-text-secondary hover:text-white transition-colors px-4 py-2"
            >
              Book Demo
            </Link>
            <div className="flex items-center gap-2">
              <Link to="/docs" className="btn btn-primary px-5 py-2.5 text-sm">
                <span className="hidden sm:inline">Get Started</span>
                <span className="sm:hidden">Docs</span>
                <ChevronRight className="w-4 h-4" />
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
          className={`lg:hidden fixed inset-x-0 top-[calc(100%-1px)] bg-bg-dark/95 backdrop-blur-2xl border-b border-white/10 transition-all duration-300 overflow-hidden ${
            isMenuOpen ? 'max-h-[80vh] opacity-100 py-8' : 'max-h-0 opacity-0 py-0'
          }`}
        >
          <div className="container flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  className={`text-lg font-medium transition-colors ${
                    location.pathname === item.path ? 'text-accent-green' : 'text-text-secondary'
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
                <ChevronRight className="w-5 h-5 text-accent-green group-hover:translate-x-1 transition-transform" />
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
