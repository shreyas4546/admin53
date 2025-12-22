
import React from 'react';
import { Camera, ChevronUp } from './Icons';
import InfiniteCarousel from './InfiniteCarousel';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerTickerItems = [
    "NEXT-GEN IMAGING", 
    "VEO RENDER ENGINE", 
    "NEURAL POST-PRODUCTION", 
    "8K CINEMATICS", 
    "SMITH OS 2.5",
    "GLOBAL CREATIVE NETWORK",
    "EST. 2026"
  ].map((text, i) => (
    <span key={i} className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-secondary/20 dark:text-white/5 mx-8 whitespace-nowrap">
      {text}
    </span>
  ));

  return (
    <footer className="mt-24 border-t border-brand-border dark:border-slate-900 bg-white dark:bg-black relative z-10 shadow-[0_-20px_80px_-20px_rgba(0,0,0,0.08)] dark:shadow-[0_-20px_80px_-20px_rgba(255,255,255,0.02)]">
      
      {/* Top Ticker Bar */}
      <div className="border-b border-brand-border/50 dark:border-slate-900/50 py-4 overflow-hidden opacity-50 hover:opacity-100 transition-opacity duration-500">
        <InfiniteCarousel 
          items={footerTickerItems} 
          speed="slow" 
          pauseOnHover={false}
        />
      </div>

      <div className="max-w-[1600px] mx-auto py-12 px-6 md:px-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          
          {/* Brand & Status */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-black dark:bg-white flex items-center justify-center">
                <Camera className="w-4 h-4 text-white dark:text-black" />
              </div>
              <h2 className="text-lg nike-title tracking-tighter">Smith Studio</h2>
            </div>
            <div className="flex items-center gap-2 border-l border-brand-border dark:border-slate-800 sm:pl-6 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></span>
              <span className="text-[8px] font-black uppercase tracking-[0.3em] opacity-40">System Active</span>
            </div>
          </div>

          {/* Copyright Info */}
          <div className="flex flex-col items-center">
            <div className="text-[8px] font-black uppercase tracking-[0.4em] text-brand-secondary/40 text-center">
              © 2025 SMITH STUDIO OPERATIONS · ALL ASSETS PROTECTED
            </div>
            <div className="mt-2 flex gap-4 text-[7px] font-black uppercase tracking-[0.2em] text-brand-secondary/20">
              <span className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Terms</span>
              <span className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Security</span>
            </div>
          </div>

          {/* Contact & Scroll Actions */}
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <div className="text-[9px] font-black text-brand-secondary tracking-[0.2em] uppercase">
                PH: +91 5353535353
              </div>
              <div className="text-[8px] font-bold text-orange-500/50 tracking-[0.1em] uppercase mt-1">
                HQ: New Delhi, India
              </div>
            </div>
            
            <button 
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full border border-brand-border dark:border-slate-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all group shadow-sm hover:shadow-2xl relative overflow-hidden"
              title="Return to Top"
            >
              <div className="absolute inset-0 bg-orange-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-10" />
              <ChevronUp className="w-6 h-6 relative z-10 transition-transform group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Extreme Bottom Ticker - Very Subtle */}
      <div className="bg-brand-light dark:bg-black py-1 overflow-hidden opacity-20 pointer-events-none">
        <InfiniteCarousel 
          items={[...footerTickerItems].reverse()} 
          speed="slow" 
          direction="right"
          pauseOnHover={false}
        />
      </div>
    </footer>
  );
};

export default Footer;
