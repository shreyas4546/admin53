import React from 'react';
import { Search, Bell, Menu } from './Icons';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="h-16 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-900 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 w-full transition-colors duration-300">
      <div className="flex items-center gap-4 flex-1 md:flex-none">
        <button 
          onClick={toggleSidebar}
          className="md:hidden text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500 group-focus-within:text-orange-500 transition-colors" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-sm pl-10 pr-4 py-2 text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:border-slate-300 dark:focus:border-slate-700 focus:ring-1 focus:ring-slate-300 dark:focus:ring-slate-700 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4 md:gap-6 pl-4">
        <button className="relative text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
        </button>
        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 hidden sm:block" />
        <button className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors hidden sm:block">
          Docs
        </button>
      </div>
    </header>
  );
};

export default Header;