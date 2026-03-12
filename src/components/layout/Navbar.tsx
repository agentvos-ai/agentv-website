import { useState, useEffect } from 'react';
import { ChevronRight, Github } from 'lucide-react';
import logo from '../../assets/logo-premium.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-3 bg-bg-dark/80 backdrop-blur-xl border-b border-white/10' 
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-transparent p-1.5 rounded-xl transition-transform group-hover:rotate-3 group-hover:scale-105">
            <img src={logo} alt="AgentEval Logo" className="w-10 h-10 object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tighter leading-none">
              Agent<span className="text-accent-green">Eval</span>
            </span>
            <span className="version-badge w-fit mt-1">v1.1 Visionary</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          {['Vision', 'Architecture', 'Security', 'Editions', 'Docs'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-text-secondary hover:text-accent-green transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-green transition-all group-hover:w-full"></span>
            </a>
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
          <button className="hidden sm:block text-sm font-semibold text-text-secondary hover:text-white transition-colors px-4 py-2">
            Book Demo
          </button>
          <button className="btn btn-primary px-5 py-2.5 text-sm">
            Get Started <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
