
import React, { useState } from 'react';
import { Search, Bell, Menu, Sun, Moon, Settings } from './Icons';

interface HeaderProps {
  toggleSidebar: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, isDark, toggleTheme }) => {
  const [showThemeToggle, setShowThemeToggle] = useState(true);

  return (
    <header className="h-20 bg-brand-light/90 dark:bg-black/90 backdrop-blur-xl flex items-center justify-between px-6 md:px-12 sticky top-0 z-20 w-full border-b border-brand-border/50 dark:border-slate-900/50">
      <div className="flex items-center gap-6 flex-1 md:flex-none">
        <button 
          onClick={toggleSidebar}
          className="text-black dark:text-white p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all flex items-center justify-center"
          title="Toggle Navigation"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="relative w-full md:w-96 group hidden sm:block">
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary group-focus-within:text-black dark:group-focus-within:text-white transition-colors" />
          <input
            type="text"
            placeholder="Search catalog..."
            className="w-full bg-transparent border-none pl-8 pr-4 py-2 text-sm text-black dark:text-white focus:outline-none focus:ring-0 placeholder:text-brand-secondary placeholder:font-bold"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4 md:gap-8">
        <button 
          onClick={() => setShowThemeToggle(!showThemeToggle)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] transition-all border shadow-sm
            ${showThemeToggle 
              ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white' 
              : 'bg-white dark:bg-slate-900 text-black dark:text-white border-brand-border dark:border-slate-800'
            }`}
        >
          <Settings className={`w-3 h-3 ${showThemeToggle ? 'animate-spin-slow' : ''}`} />
          {showThemeToggle ? 'Lock UI' : 'System Controls'}
        </button>

        {showThemeToggle && (
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-brand-border dark:border-slate-800 bg-white dark:bg-slate-900 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all active:scale-95 flex items-center justify-center group animate-fade-in"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? (
              <Sun className="w-5 h-5 transition-transform group-hover:rotate-45" />
            ) : (
              <Moon className="w-5 h-5 transition-transform group-hover:-rotate-12" />
            )}
          </button>
        )}

        <button className="text-[11px] font-black uppercase tracking-widest text-brand-secondary hover:text-black dark:hover:text-white transition-colors hidden md:block">
          Support
        </button>
        
        <button className="relative text-black dark:text-white p-1 hover:scale-110 transition-transform">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-black dark:bg-white rounded-full border-2 border-brand-light dark:border-black" />
        </button>
      </div>
    </header>
  );
};

export default Header;
