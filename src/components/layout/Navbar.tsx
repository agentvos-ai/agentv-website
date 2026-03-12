import { useState, useEffect } from 'react';
import { ChevronRight, Github } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/logo-premium.png';
import BookDemoModal from '../ui/BookDemoModal';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Solution', path: '/solution' },
    { name: 'Docs', path: '/docs' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Blog', path: '/blog' },
    { name: 'Insights', path: '/insights' },
    { name: 'Company', path: '/company' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled 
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
                Agent<span className="text-accent-green">Eval</span>
              </span>
              <span className="version-badge w-fit mt-1">v1.1 Visionary</span>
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
            <button 
              onClick={() => setIsDemoOpen(true)}
              className="hidden sm:block text-sm font-semibold text-text-secondary hover:text-white transition-colors px-4 py-2"
            >
              Book Demo
            </button>
            <Link to="/docs" className="btn btn-primary px-5 py-2.5 text-sm">
              Get Started <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>
      <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </>
  );
};

export default Navbar;
