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
  const [isDark, setIsDark] = useState(false); // Default to light to show the Nike theme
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
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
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
                 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-6 border-b border-brand-border dark:border-slate-800">
                    <div>
                        <h2 className="text-4xl nike-title text-black dark:text-white">Projects</h2>
                        <p className="text-brand-secondary mt-2 font-medium">Manage client work and deliverables.</p>
                    </div>
                    <button className="w-full sm:w-auto bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-all active:scale-95">
                        + New Project
                    </button>
                 </div>
                <ProjectTable />
            </div>
        );
      case ViewState.DASHBOARD:
      default:
        return (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="mb-12">
              <span className="text-xs font-black tracking-widest uppercase text-brand-secondary">Management Console</span>
              <h1 className="text-5xl md:text-7xl nike-title text-black dark:text-white mt-2">
                CRAFTED FOR<br />
                <span className="text-brand-secondary opacity-50 italic">EFFICIENCY</span>
              </h1>
              <p className="text-brand-secondary dark:text-slate-400 mt-6 text-lg max-w-xl font-medium leading-relaxed">
                Syncing creative vision with technical precision. Your Smith Studio dashboard is optimized for focus.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {metrics.map((metric, index) => (
                <StatsCard key={index} metric={metric} index={index} />
              ))}
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <ChartSection isDark={isDark} />
              </div>
              <div className="xl:col-span-1 flex flex-col gap-6">
                 <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 p-8 flex-1 rounded-3xl">
                    <h3 className="text-xs font-black text-black dark:text-white uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-black dark:bg-white"></div>
                        Live Stream
                    </h3>
                    <ul className="space-y-8 relative">
                        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-brand-border dark:bg-slate-800" />
                        {[1,2,3,4].map((i) => (
                            <li key={i} className="flex gap-5 items-start relative z-10 group">
                                <div className="w-4 h-4 mt-1.5 bg-white dark:bg-black border border-brand-border dark:border-slate-800 rounded-full flex-shrink-0 group-hover:bg-black dark:group-hover:bg-white transition-all duration-300"></div>
                                <div>
                                    <p className="text-sm text-black dark:text-slate-300 font-bold leading-tight group-hover:translate-x-1 transition-transform">
                                        Asset Uploaded: <span className="font-normal opacity-60">Luxury Real Estate Campaign</span>
                                    </p>
                                    <p className="text-[10px] text-brand-secondary mt-1 uppercase font-black tracking-widest">2m ago</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                 </div>
              </div>
            </div>

            <div className="pt-4">
              <ProjectTable />
            </div>
          </div>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-black z-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <Camera className="w-12 h-12 text-black dark:text-white animate-pulse" />
          <h1 className="mt-8 text-2xl nike-title tracking-[0.5em]">SMITH</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-light dark:bg-black text-black dark:text-white font-sans transition-colors duration-500 overflow-x-hidden">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="md:ml-64 relative z-10 flex flex-col min-h-screen">
        <Header 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          isDark={isDark}
          toggleTheme={toggleTheme}
        />
        
        <main className="flex-1 p-6 md:p-12 max-w-[1400px] mx-auto w-full">
            <div key={currentView} className="animate-fade-in-up">
                {renderContent()}
            </div>
        </main>
      </div>
    </div>
  );
};

export default App;