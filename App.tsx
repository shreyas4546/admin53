import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import ChartSection from './components/ChartSection';
import ProjectTable from './components/ProjectTable';
import AIContentGenerator from './components/AIContentGenerator';
import CalendarView from './components/CalendarView';
import SettingsView from './components/SettingsView';
import { ViewState, StatMetric } from './types';
import { Camera } from './components/Icons';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [isDark, setIsDark] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    // Simulate initial loading sequence
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800); // 2.8 seconds animation
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => setIsDark(!isDark);

  const metrics: StatMetric[] = [
    { label: 'Total Revenue', value: '₹2,05,80,000', change: '+12.5%', trend: 'up' },
    { label: 'Portfolio Views', value: '84.2K', change: '+5.4%', trend: 'up' },
    { label: 'New Inquiries', value: '28', change: '+12%', trend: 'up' },
    { label: 'Active Projects', value: '14', change: '0%', trend: 'neutral' },
  ];

  const renderContent = () => {
    switch (currentView) {
      case ViewState.AI_STUDIO:
        return <AIContentGenerator />;
      case ViewState.SETTINGS:
        return <SettingsView isDark={isDark} toggleTheme={toggleTheme} />;
      case ViewState.CALENDAR:
        return <CalendarView />;
      case ViewState.PROJECTS:
        return (
            <div className="space-y-8">
                 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Projects</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage client work and deliverables.</p>
                    </div>
                    <button className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:from-orange-400 hover:to-orange-500 transition-all shadow-lg shadow-orange-500/20 hover:scale-105 active:scale-95">
                        + Create New
                    </button>
                 </div>
                <ProjectTable />
            </div>
        );
      case ViewState.DASHBOARD:
      default:
        return (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-light text-slate-900 dark:text-white tracking-tight">
                Welcome back, <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Admin</span>
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-base md:text-lg">
                Here's what's happening at Smith Studio today.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <StatsCard key={index} metric={metric} index={index} />
              ))}
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <ChartSection isDark={isDark} />
              </div>
              <div className="xl:col-span-1 flex flex-col gap-6">
                 <div className="bg-white dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200 dark:border-slate-800 p-6 flex-1 rounded-xl shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                        Recent Activity
                    </h3>
                    <ul className="space-y-6 relative">
                        <div className="absolute left-[15px] top-2 bottom-2 w-[1px] bg-slate-200 dark:bg-slate-800" />
                        {[1,2,3,4].map((i) => (
                            <li key={i} className="flex gap-4 items-start relative z-10 group">
                                <div className="w-8 h-8 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-[10px] font-bold text-indigo-500 rounded-full group-hover:border-indigo-500/50 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/30 transition-all duration-300">
                                    0{i}
                                </div>
                                <div className="pt-1">
                                    <p className="text-sm text-slate-600 dark:text-slate-400 font-light leading-snug">
                                        <span className="text-slate-900 dark:text-white font-medium group-hover:text-indigo-400 transition-colors">Concept Upload</span> by Sarah for <span className="text-slate-900 dark:text-white">Neon Brand</span>.
                                    </p>
                                    <p className="text-[10px] text-slate-400 dark:text-slate-600 mt-1 uppercase tracking-wider">2h ago</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                 </div>
              </div>
            </div>

            <ProjectTable />
          </div>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#020617] z-50 flex items-center justify-center px-4">
        <style>{`
          @keyframes draw {
            0% { stroke-dashoffset: 100; opacity: 0; }
            10% { opacity: 1; }
            100% { stroke-dashoffset: 0; opacity: 1; }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
             <Camera className="w-16 h-16 md:w-20 md:h-20 text-orange-500" />
             {/* Overlay for SVG animation effect */}
             <svg className="absolute top-0 left-0 w-16 h-16 md:w-20 md:h-20 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path 
                  d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" 
                  style={{ strokeDasharray: 100, animation: 'draw 2s ease-out forwards', opacity: 0 }}
                />
                <circle 
                  cx="12" cy="13" r="3" 
                  style={{ strokeDasharray: 100, animation: 'draw 2s ease-out 0.5s forwards', opacity: 0 }}
                />
             </svg>
          </div>
          
          <div className="text-center" style={{ animation: 'fadeInUp 1s ease-out 1s forwards', opacity: 0 }}>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-widest uppercase mb-1">Smith Studio</h1>
            <div className="flex items-center justify-center gap-2">
              <div className="h-[1px] w-6 md:w-8 bg-slate-700"></div>
              <p className="text-[10px] md:text-xs text-orange-500 tracking-[0.3em] uppercase">Loading OS 2.0</p>
              <div className="h-[1px] w-6 md:w-8 bg-slate-700"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-200 font-sans selection:bg-orange-500 selection:text-white transition-colors duration-500 overflow-x-hidden">
        {/* Ambient Background Mesh - Enhanced Color Palette */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-violet-600/5 blur-[120px] rounded-full mix-blend-screen" />
            <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] bg-orange-500/5 blur-[120px] rounded-full mix-blend-screen" />
            <div className="absolute bottom-0 right-[20%] w-[30%] h-[30%] bg-cyan-500/5 blur-[100px] rounded-full mix-blend-screen" />
            <div className="absolute bottom-[-10%] left-[20%] w-[25%] h-[25%] bg-rose-500/5 blur-[100px] rounded-full mix-blend-screen" />
        </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 md:hidden animate-fade-in"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="md:ml-64 relative z-10 flex flex-col min-h-screen transition-all duration-300">
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <main className="flex-1 p-4 md:p-8 lg:p-10 max-w-[1600px] mx-auto w-full relative">
            <div key={currentView} className="animate-fade-in-up">
                {renderContent()}
            </div>
        </main>
      </div>
    </div>
  );
};

export default App;