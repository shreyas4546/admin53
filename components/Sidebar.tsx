
import React from 'react';
import { ViewState, User } from '../types';
import { LayoutDashboard, FolderKanban, Sparkles, BarChart3, Settings, Camera, LogOut, X, CalendarIcon, ChevronLeft, UserIcon } from './Icons';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, isOpen, onClose, user, onLogout }) => {
  const menuItems = [
    { id: ViewState.DASHBOARD, label: 'Overview', icon: LayoutDashboard, roles: ['ADMIN', 'OPERATOR'] },
    { id: ViewState.PROJECTS, label: 'Projects', icon: FolderKanban, roles: ['ADMIN', 'OPERATOR'] },
    { id: ViewState.CALENDAR, label: 'Schedule', icon: CalendarIcon, roles: ['ADMIN', 'OPERATOR'] },
    { id: ViewState.AI_STUDIO, label: 'AI Studio', icon: Sparkles, roles: ['ADMIN', 'OPERATOR'] },
    { id: ViewState.ANALYTICS, label: 'Analytics', icon: BarChart3, roles: ['ADMIN'] },
    { id: ViewState.SETTINGS, label: 'Settings', icon: Settings, roles: ['ADMIN', 'OPERATOR'] },
  ];

  const filteredItems = menuItems.filter(item => 
    !user || item.roles.includes(user.role)
  );

  const handleNavigation = (id: ViewState) => {
    onNavigate(id);
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <aside 
      className={`
        w-64 h-screen bg-white dark:bg-black border-r border-brand-border dark:border-slate-800 
        flex flex-col fixed left-0 top-0 z-40 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}
    >
      <div className="p-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-black dark:bg-white rounded-none flex items-center justify-center text-white dark:text-black shadow-lg">
            <Camera className="w-6 h-6" />
          </div>
          <h1 className="text-xl nike-title tracking-tighter">Smith</h1>
        </div>
        <button 
          onClick={onClose} 
          className="text-black dark:text-white p-2 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-full transition-all"
          title="Close Menu"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-8 overflow-y-auto custom-scrollbar">
        {filteredItems.map((item, index) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              style={{ 
                transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? 'translateX(0)' : 'translateX(-20px)'
              }}
              className={`w-full flex items-center gap-4 px-5 py-4 text-sm transition-all duration-500 group relative
                ${isActive 
                  ? 'text-white bg-black dark:bg-white dark:text-black font-black shadow-lg' 
                  : 'text-brand-secondary hover:text-black dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
            >
              <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-white dark:text-black' : 'opacity-40 group-hover:opacity-100'}`} />
              <span className="uppercase font-black tracking-widest text-[11px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Health & User Profile */}
      <div className="p-8 border-t border-brand-border/30 dark:border-slate-900 space-y-6">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></span>
                <span className="text-[7px] font-black uppercase tracking-[0.2em] opacity-40">System_OK</span>
            </div>
            <span className="text-[7px] font-black uppercase tracking-[0.2em] opacity-40">Sync_99.9%</span>
        </div>

        <div className="flex flex-col gap-4 group cursor-pointer" onClick={() => handleNavigation(ViewState.SETTINGS)}>
            <div className="overflow-hidden">
                <p className="text-xs font-black uppercase tracking-widest truncate mb-3">{user?.name || 'Guest Account'}</p>
                
                {/* Avatar Display */}
                <div className="relative inline-block mb-3">
                  <div className="w-14 h-14 bg-brand-light dark:bg-slate-800 border-2 border-brand-border dark:border-slate-700 rounded-full flex items-center justify-center transition-all group-hover:border-black dark:group-hover:border-white overflow-hidden shadow-inner">
                    {user?.avatar ? (
                      <img src={user.avatar} className="w-full h-full object-cover" alt="Profile" />
                    ) : (
                      <UserIcon className="w-8 h-8 text-brand-secondary opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                    )}
                  </div>
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-black rounded-full animate-pulse"></div>
                </div>

                <div className="flex flex-col gap-2">
                  <div>
                    <span className={`px-2 py-0.5 border border-brand-border dark:border-slate-800 rounded-full text-[8px] font-black uppercase tracking-[0.2em] ${user?.role === 'ADMIN' ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-brand-light dark:bg-black text-brand-secondary'}`}>
                      {user?.role || 'Restricted'}
                    </span>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onLogout(); }}
                    className="text-[10px] font-bold text-brand-secondary hover:text-black dark:hover:text-white transition-colors flex items-center gap-1 mt-2 group/logout"
                  >
                      Term. Sign Out <LogOut className="w-3 h-3 group-hover/logout:translate-x-1 transition-transform" />
                  </button>
                </div>
            </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
