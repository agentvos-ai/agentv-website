import React from 'react';
import { Github, Twitter, Linkedin, Shield as ShieldIcon } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-bg-darker border-t border-glass-border py-20">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-accent-green p-1 rounded-lg">
                <ShieldIcon className="w-5 h-5 text-slate-900" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Agent<span className="text-accent-green">Eval</span>
              </span>
            </div>
            <p className="text-text-muted max-w-sm mb-8 text-sm">
              The operational standard for multi-agent reliability. Open core, enterprise ready, and built for the future of autonomous systems.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 glass flex items-center justify-center rounded-lg hover:text-accent-green transition-colors"><Github className="w-5 h-5 md:w-4 md:h-4" /></a>
              <a href="#" className="w-10 h-10 glass flex items-center justify-center rounded-lg hover:text-accent-green transition-colors"><Twitter className="w-5 h-5 md:w-4 md:h-4" /></a>
              <a href="#" className="w-10 h-10 glass flex items-center justify-center rounded-lg hover:text-accent-green transition-colors"><Linkedin className="w-5 h-5 md:w-4 md:h-4" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white">Platform</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-accent-green transition-colors">OSS Core</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Drift Tracking</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">AES Spec</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Security</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-white">Company</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-accent-green transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-glass-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xs text-text-muted font-mono">
            &copy; 2026 AgentEval. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-green"></span>
              <span className="text-[10px] text-text-muted uppercase font-bold tracking-widest">System Operational</span>
            </div>
            <span className="text-text-muted opacity-20 px-2">|</span>
            <div className="flex gap-4 text-xs text-text-muted font-mono">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
