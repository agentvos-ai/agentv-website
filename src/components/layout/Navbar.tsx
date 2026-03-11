import React from 'react';
import { Shield as ShieldIcon, ChevronRight } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass fixed top-0 w-full z-50 py-4">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-accent-green p-1.5 rounded-lg">
            <ShieldIcon className="w-6 h-6 text-slate-900" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Agent<span className="text-accent-green">Eval</span>
          </span>
          <span className="version-badge">v2.0 Beta</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
          <a href="#" className="hover:text-white transition-colors">OSS</a>
          <a href="#" className="hover:text-white transition-colors">Enterprise</a>
          <a href="#" className="hover:text-white transition-colors">Docs</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="text-sm font-semibold hover:text-white transition-colors mr-2">Sign In</button>
          <button className="btn btn-primary text-sm">
            Request Demo <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
