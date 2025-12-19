import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, FolderKanban, Sparkles, BarChart3, Settings, Camera, LogOut, X, CalendarIcon } from './Icons';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, isOpen, onClose }) => {
  const menuItems = [
    { id: ViewState.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: ViewState.PROJECTS, label: 'Projects', icon: FolderKanban },
    { id: ViewState.CALENDAR, label: 'Calendar', icon: CalendarIcon },
    { id: ViewState.AI_STUDIO, label: 'AI Studio', icon: Sparkles },
    { id: ViewState.ANALYTICS, label: 'Analytics', icon: BarChart3 },
    { id: ViewState.SETTINGS, label: 'Settings', icon: Settings },
  ];

  const handleNavigation = (id: ViewState) => {
    onNavigate(id);
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <aside 
      className={`
        w-64 h-screen bg-white dark:bg-[#0B1121] border-r border-slate-200 dark:border-slate-800/60 
        flex flex-col fixed left-0 top-0 z-40 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 shadow-2xl md:shadow-none
      `}
    >
      <div className="p-8 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-3 mb-1.5">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
            <Camera className="w-5 h-5" />
          </div>
          <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white uppercase leading-none">
                Smith
              </h1>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Studio</span>
          </div>
        </div>
        {/* Mobile Close Button */}
        <button 
          onClick={onClose}
          className="md:hidden text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors p-1"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex-1 px-3 space-y-1.5 mt-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigation(item.id)}
            className={`w-full flex items-center gap-3.5 px-4 py-3 text-sm rounded-xl transition-all duration-300 group relative overflow-hidden
              ${currentView === item.id 
                ? 'text-white bg-slate-900 dark:bg-white/10 font-semibold shadow-md translate-x-1' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white hover:translate-x-1'
              }`}
          >
            {/* Active State Gradient Background for Dark Mode */}
            {currentView === item.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none" />
            )}
            
            <item.icon className={`w-5 h-5 transition-colors ${currentView === item.id ? 'text-orange-500 dark:text-orange-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'}`} />
            <span className="tracking-wide">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800/60 mt-auto">
        <button className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group text-left">
            <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-400 to-rose-400 flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-white dark:ring-slate-950">
                    AS
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-950 rounded-full"></div>
            </div>
            <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Alex Smith</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Administrator</p>
            </div>
            <LogOut className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;