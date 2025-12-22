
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
import Intro3D from './components/Intro3D';
import Login from './components/Login';
import InfiniteCarousel from './components/InfiniteCarousel';
import { ViewState, StatMetric, User } from './types';
import { Camera, Globe, Sparkles, Video, Brain } from './components/Icons';

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  
  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Theme Sync
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Auth Persistence Check
  useEffect(() => {
    const savedUser = localStorage.getItem('smith_studio_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Auth hydration failed");
      }
    }
    setIsAuthChecking(false);
  }, []);

  // Scrolling Lock for Loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isLoading]);

  // API Key Check
  useEffect(() => {
    const checkApiKey = async () => {
      if (window.aistudio) {
        try {
          const selected = await window.aistudio.hasSelectedApiKey();
          setHasApiKey(selected);
        } catch (error) {
          console.error("Failed to check API key status:", error);
        }
      }
    };
    checkApiKey();
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('smith_studio_user', JSON.stringify(newUser));
    // Reset view to dashboard on login
    setCurrentView(ViewState.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('smith_studio_user');
  };

  const toggleTheme = () => setIsDark(!isDark);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const metrics: StatMetric[] = [
    { label: 'Booking Revenue', value: '₹14.5L', change: '+22.5%', trend: 'up' },
    { label: 'Upcoming Shoots', value: '12', change: '+4', trend: 'up' },
    { label: 'Galleries Online', value: '184', change: '+12%', trend: 'up' },
    { label: 'Inquiry Conv.', value: '18%', change: '-2%', trend: 'down' },
  ];

  const handleOpenKeySelector = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  const tickerItems = [
    "PRECISION CAPTURE", "CINEMATIC EXCELLENCE", "AI INTEGRATION", "SMITH STUDIO 2.0", 
    "HIGH FIDELITY RENDERING", "GLOBAL OPERATIONS", "CREATIVE DOMINANCE", "FUTURE OF IMAGING"
  ].map((text, i) => (
    <span key={i} className="nike-title text-4xl md:text-6xl text-brand-secondary/20 dark:text-white/10 select-none px-4 italic">
      {text}
    </span>
  ));

  const partnerItems = [
    { name: 'Gemini Pro', icon: Brain },
    { name: 'Veo Engine', icon: Video },
    { name: 'Flash 2.5', icon: Sparkles },
    { name: 'Global CDN', icon: Globe },
    { name: 'Capture Core', icon: Camera }
  ].map((partner, i) => (
    <div key={i} className="flex items-center gap-3 px-8 py-3 bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-full group hover:border-black dark:hover:border-white transition-all shadow-sm">
      <partner.icon className="w-5 h-5 text-orange-500 group-hover:scale-110 transition-transform" />
      <span className="text-[10px] font-black uppercase tracking-widest text-black dark:text-white">{partner.name}</span>
    </div>
  ));

  const renderContent = () => {
    // Guards for restricted roles
    if (user?.role === 'OPERATOR') {
      if (currentView === ViewState.ANALYTICS || currentView === ViewState.SETTINGS) {
        return (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-12 bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] shadow-sm">
             <div className="w-20 h-20 bg-rose-500/10 rounded-full flex items-center justify-center mb-8">
                <Globe className="w-10 h-10 text-rose-500" />
             </div>
             <h2 className="text-4xl nike-title mb-4">ACCESS DENIED</h2>
             <p className="text-brand-secondary font-bold uppercase tracking-widest text-xs">Administrative Clearance Required for Terminal {currentView}</p>
             <button onClick={() => setCurrentView(ViewState.DASHBOARD)} className="mt-10 px-10 py-4 bg-black dark:bg-white text-white dark:text-black text-[10px] font-black uppercase tracking-widest rounded-full">Return to Safe Sector</button>
          </div>
        );
      }
    }

    if (currentView === ViewState.AI_STUDIO && hasApiKey === false) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[500px] p-12 bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] text-center shadow-xl animate-fade-in">
          <Camera className="w-16 h-16 text-brand-secondary mb-8 opacity-20" />
          <h2 className="text-4xl nike-title mb-6 text-black dark:text-white">Premium Engine Access</h2>
          <p className="text-brand-secondary max-w-md mb-12 font-medium">
            Studio Engine 2.0 requires a paid API key for high-fidelity generation (Veo Video, Pro Imaging, and Advanced Reasoning).
          </p>
          <div className="flex flex-col gap-6 items-center">
            <button 
              onClick={handleOpenKeySelector}
              className="px-12 py-5 bg-black dark:bg-white text-white dark:text-black rounded-full text-[11px] font-black uppercase tracking-[0.4em] hover:scale-105 transition-all shadow-2xl active:scale-95"
            >
              Select Paid API Key
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] font-bold text-brand-secondary hover:text-black dark:hover:text-white transition-colors underline underline-offset-8"
            >
              Learn about Billing Requirements
            </a>
          </div>
        </div>
      );
    }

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

            {/* Branding Infinite Ticker */}
            <div className="py-8 border-y border-brand-border dark:border-slate-900 overflow-hidden">
               <InfiniteCarousel items={tickerItems} speed="fast" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <StatsCard key={index} metric={metric} index={index} />
              ))}
            </div>

            {/* Partner Logos Carousel */}
            <div className="bg-brand-light dark:bg-black py-4">
               <InfiniteCarousel items={partnerItems} speed="slow" direction="right" />
            </div>
            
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
    return <Intro3D onComplete={() => setIsLoading(false)} />;
  }

  if (!user && !isAuthChecking) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-brand-light dark:bg-black text-black dark:text-white font-sans transition-colors duration-500 overflow-x-hidden selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-md z-30 md:hidden transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        user={user}
        onLogout={handleLogout}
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
