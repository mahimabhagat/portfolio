import React from 'react';
import { Terminal } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black pt-16 pb-8 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex items-center gap-2">
            <Terminal className="text-brand" size={28} />
            <span className="text-2xl font-bold tracking-tighter">
              JD<span className="text-brand">.</span>
            </span>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-text-secondary">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#expertise" className="hover:text-white transition-colors">Expertise</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-sm text-text-secondary gap-4">
          <p>&copy; {new Date().getFullYear()} John Doe. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <span className="text-brand">React</span> & <span className="text-brand">Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
