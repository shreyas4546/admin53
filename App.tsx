
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import ChartSection from './components/ChartSection';
import ProjectTable from './components/ProjectTable';
import AIContentGenerator from './components/AIContentGenerator';
import CalendarView from './components/CalendarView';
import SettingsView from './components/SettingsView';
import Footer from './components/Footer';
import { ViewState, StatMetric } from './types';
import { Camera, Sparkles, FolderKanban, Clock } from './components/Icons';

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    // Check for selected API key on mount per guidelines
    const checkApiKey = async () => {
      if (typeof window.aistudio !== 'undefined') {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } else {
        setHasKey(true); // Default to true if helper not present
      }
    };
    checkApiKey();

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenKeySelector = async () => {
    if (typeof window.aistudio !== 'undefined') {
      await window.aistudio.openSelectKey();
      // Assume success after opening per guidelines to mitigate race conditions
      setHasKey(true);
    }
  };

  const toggleTheme = () => setIsDark(!isDark);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const metrics: StatMetric[] = [
    { label: 'Booking Revenue', value: '₹14.5L', change: '+22.5%', trend: 'up' },
    { label: 'Upcoming Shoots', value: '12', change: '+4', trend: 'up' },
    { label: 'Galleries Online', value: '184', change: '+12%', trend: 'up' },
    { label: 'Inquiry Conv.', value: '18%', change: '-2%', trend: 'down' },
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
            <div className="space-y-12">
                 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6 pb-8 border-b border-brand-border dark:border-slate-800">
                    <div>
                        <h2 className="text-5xl nike-title text-black dark:text-white">Studio Ledger</h2>
                        <p className="text-brand-secondary mt-3 font-medium uppercase text-[10px] tracking-[0.4em]">Managing Standard Service Deployments</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="bg-white dark:bg-black text-black dark:text-white border-2 border-black dark:border-white px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all active:scale-95">
                            Export Ledger
                        </button>
                        <button className="bg-black dark:bg-white text-white dark:text-black px-10 py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:opacity-80 transition-all active:scale-95 shadow-xl">
                            + Record Shoot
                        </button>
                    </div>
                 </div>

                 {/* Quick Category Stats */}
                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Wedding Ops', count: '03', icon: '💍' },
                        { label: 'Pre-Wedding', count: '02', icon: '🌅' },
                        { label: 'Portraits', count: '05', icon: '📸' },
                        { label: 'Events', count: '02', icon: '🎥' }
                    ].map((item, i) => (
                        <div key={i} className="p-8 bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-3xl group hover:border-black dark:hover:border-white transition-all">
                            <span className="text-2xl mb-4 block opacity-50 group-hover:opacity-100 transition-opacity">{item.icon}</span>
                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary">{item.label}</h4>
                            <p className="text-3xl font-black mt-2 text-black dark:text-white">{item.count}</p>
                        </div>
                    ))}
                 </div>

                <ProjectTable />
            </div>
        );
      case ViewState.DASHBOARD:
      default:
        return (
          <div className="space-y-16">
            {/* Studio Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <span className="text-[10px] font-black tracking-[0.4em] uppercase text-brand-secondary mb-4 block">Studio Management Console</span>
                <h1 className="text-6xl md:text-8xl nike-title text-black dark:text-white mt-2 leading-[0.85]">
                  CAPTURE<br />
                  <span className="text-brand-secondary opacity-30 italic">OPERATIONS</span>
                </h1>
                <p className="text-brand-secondary dark:text-slate-400 mt-8 text-xl max-w-xl font-medium leading-relaxed">
                  Managing every frame of Smith Studio. From initial booking to the final cinematic delivery.
                </p>
              </div>
              <div className="flex gap-4">
                 <button onClick={() => setCurrentView(ViewState.CALENDAR)} className="px-8 py-4 border-2 border-black dark:border-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
                    View Schedule
                 </button>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <StatsCard key={index} metric={metric} index={index} />
              ))}
            </div>
            
            {/* Primary Data Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <ChartSection isDark={isDark} />
              </div>
              <div className="xl:col-span-1 flex flex-col gap-8">
                 <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 p-10 flex-1 rounded-[40px] shadow-sm">
                    <h3 className="text-[10px] font-black text-black dark:text-white uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-black dark:bg-white"></div>
                        Studio Activity
                    </h3>
                    <ul className="space-y-10 relative">
                        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-brand-border dark:bg-slate-800" />
                        {[
                          { action: 'Gallery Uploaded', target: 'Beachside Portrait', time: '5m ago' },
                          { action: 'New Inquiry', target: 'Wedding - Dec 2025', time: '18m ago' },
                          { action: 'Payment Recieved', target: 'Malhotra Wedding', time: '1h ago' },
                          { action: 'Draft Approved', target: 'Product Launch Video', time: '3h ago' },
                        ].map((item, i) => (
                            <li key={i} className="flex gap-6 items-start relative z-10 group">
                                <div className="w-4 h-4 mt-1.5 bg-white dark:bg-black border-2 border-black dark:border-white rounded-full flex-shrink-0 group-hover:scale-125 transition-all duration-300"></div>
                                <div>
                                    <p className="text-sm text-black dark:text-slate-200 font-bold leading-tight group-hover:translate-x-1 transition-transform">
                                        {item.action}: <span className="font-normal opacity-50">{item.target}</span>
                                    </p>
                                    <p className="text-[9px] text-brand-secondary mt-1 uppercase font-black tracking-widest">{item.time}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                 </div>
              </div>
            </div>

            {/* Shoot Previews / Editing Queue */}
            <section className="space-y-8">
                <div className="flex justify-between items-center border-b border-brand-border dark:border-slate-800 pb-6">
                    <h3 className="text-sm font-black uppercase tracking-[0.4em]">Post-Production Queue</h3>
                    <button onClick={() => setCurrentView(ViewState.PROJECTS)} className="text-[10px] font-black uppercase tracking-widest text-brand-secondary hover:text-black dark:hover:text-white transition-colors">Manage Deliverables →</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {[1,2,3,4,5].map(i => (
                        <div key={i} className="group relative aspect-[4/5] bg-brand-light dark:bg-slate-900 rounded-3xl overflow-hidden border border-brand-border dark:border-slate-800 hover:border-black dark:hover:border-white transition-all cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                                <p className="text-[9px] font-black uppercase tracking-widest text-white/60 mb-1">Batch #{1024 + i}</p>
                                <p className="text-xs font-black uppercase tracking-widest text-white">RAW Processing...</p>
                                <div className="w-full bg-white/20 h-1 mt-3 rounded-full overflow-hidden">
                                  <div className="bg-white h-full" style={{ width: `${20 + i * 15}%` }}></div>
                                </div>
                            </div>
                            <div className="w-full h-full flex items-center justify-center opacity-10 group-hover:scale-110 transition-transform">
                                <Camera className="w-12 h-12 text-black dark:text-white" />
                            </div>
                            {i === 1 && <div className="absolute top-4 left-4 px-3 py-1 bg-black text-white text-[8px] font-black uppercase tracking-widest">Urgent</div>}
                        </div>
                    ))}
                </div>
            </section>

            <div className="pt-10">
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
          <h1 className="mt-8 text-2xl nike-title tracking-[1em] translate-x-[0.5em]">SMITH</h1>
          <p className="mt-4 text-[9px] font-black uppercase tracking-[0.5em] text-brand-secondary animate-pulse">Syncing Studio Records</p>
        </div>
      </div>
    );
  }

  // Mandatory API Key Selection UI
  if (hasKey === false) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-black z-[60] flex items-center justify-center p-6 text-black dark:text-white">
        <div className="max-w-md w-full text-center space-y-8 animate-fade-in">
           <Camera className="w-16 h-16 mx-auto text-black dark:text-white" />
           <h1 className="text-4xl nike-title tracking-tighter uppercase">Authentication Required</h1>
           <p className="text-brand-secondary text-[11px] font-black uppercase tracking-[0.4em] leading-relaxed">
             Smith Studio 2.0 requires a valid AI Studio API key from a paid Google Cloud project to operate advanced rendering pipelines.
           </p>
           <div className="space-y-4">
             <button 
               onClick={handleOpenKeySelector}
               className="w-full py-6 bg-black dark:bg-white text-white dark:text-black rounded-[30px] text-[12px] font-black uppercase tracking-[0.4em] shadow-2xl hover:scale-[1.02] transition-all active:scale-95"
             >
               Open Key Vault
             </button>
             <a 
               href="https://ai.google.dev/gemini-api/docs/billing" 
               target="_blank" 
               rel="noopener noreferrer"
               className="block text-[9px] font-black text-brand-secondary hover:text-black dark:hover:text-white uppercase tracking-widest transition-colors"
             >
               Billing & Setup Guide
             </a>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-light dark:bg-black text-black dark:text-white font-sans transition-colors duration-500 overflow-x-hidden selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-md z-30 md:hidden transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className={`relative z-10 flex flex-col min-h-screen transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'ml-0'}`}>
        <Header 
          toggleSidebar={toggleSidebar} 
          isDark={isDark}
          toggleTheme={toggleTheme}
        />
        
        <main className="flex-1 p-6 md:p-16 lg:p-20 max-w-[1600px] mx-auto w-full">
            <div key={currentView} className="animate-fade-in-up">
                {renderContent()}
            </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;
