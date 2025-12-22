
import React from 'react';
import { Camera, ChevronUp } from './Icons';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-12 border-t border-brand-border dark:border-slate-900 bg-white dark:bg-black py-8 px-6 md:px-16">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Brand & Status - Compact */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-black dark:bg-white flex items-center justify-center">
                <Camera className="w-4 h-4 text-white dark:text-black" />
              </div>
              <h2 className="text-lg nike-title tracking-tighter">Smith Studio</h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 border-l border-brand-border dark:border-slate-800 pl-6 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></span>
              <span className="text-[8px] font-black uppercase tracking-[0.3em] opacity-40">System Active</span>
            </div>
          </div>

          {/* Copyright - Center */}
          <div className="text-[8px] font-black uppercase tracking-[0.4em] text-brand-secondary/40">
            © 2025 SMITH STUDIO OPERATIONS · ALL ASSETS PROTECTED
          </div>

          {/* Contact & Top - Compact */}
          <div className="flex items-center gap-8">
            <div className="text-[9px] font-black text-brand-secondary tracking-[0.2em] uppercase">
              PH: 5353535353
            </div>
            
            <button 
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full border border-brand-border dark:border-slate-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all group"
              title="Return to Top"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
