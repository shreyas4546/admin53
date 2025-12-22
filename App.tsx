
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import ChartSection from './components/ChartSection';
import ProjectTable, { initialProjectsData } from './components/ProjectTable';
import AIContentGenerator from './components/AIContentGenerator';
import CalendarView from './components/CalendarView';
import SettingsView from './components/SettingsView';
import Footer from './components/Footer';
import Intro3D from './components/Intro3D';
import Login from './components/Login';
import InfiniteCarousel from './components/InfiniteCarousel';
import { ViewState, StatMetric, User, Project } from './types';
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
  
  const [user, setUser] = useState<User | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('smith_studio_projects');
    return saved ? JSON.parse(saved) : initialProjectsData;
  });

  const [metrics, setMetrics] = useState<StatMetric[]>([
    { label: 'Booking Revenue', value: '₹14.5L', change: '+22.5%', trend: 'up' },
    { label: 'Upcoming Shoots', value: '12', change: '+4', trend: 'up' },
    { label: 'Galleries Online', value: '184', change: '+12%', trend: 'up' },
    { label: 'Inquiry Conv.', value: '18%', change: '-2%', trend: 'down' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(m => {
        if (m.label === 'Inquiry Conv.') {
          const newVal = Math.max(10, Math.min(30, parseInt(m.value) + (Math.random() > 0.5 ? 1 : -1)));
          return { ...m, value: `${newVal}%` };
        }
        if (m.label === 'Booking Revenue' && Math.random() > 0.8) {
          const current = parseFloat(m.value.replace('₹', '').replace('L', ''));
          const next = (current + 0.1).toFixed(1);
          return { ...m, value: `₹${next}L` };
        }
        return m;
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem('smith_studio_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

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

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('smith_studio_user', JSON.stringify(newUser));
    setCurrentView(ViewState.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('smith_studio_user');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('smith_studio_user', JSON.stringify(updatedUser));
  };

  const handleIntroComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const toggleTheme = () => setIsDark(!isDark);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const tickerItems = [
    "PRECISION CAPTURE", "CINEMATIC EXCELLENCE", "AI INTEGRATION", "SMITH STUDIO 2.0", 
    "HIGH FIDELITY RENDERING", "GLOBAL OPERATIONS", "CREATIVE DOMINANCE", "FUTURE OF IMAGING"
  ].map((text, i) => (
    <span key={i} className="nike-title text-4xl md:text-6xl text-brand-secondary/20 dark:text-white/10 select-none px-4 italic">
      {text}
    </span>
  ));

  const updateProjects = useCallback((newProjects: Project[]) => {
    setProjects(newProjects);
  }, []);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.AI_STUDIO:
        return <AIContentGenerator />;
      case ViewState.SETTINGS:
        return <SettingsView isDark={isDark} toggleTheme={toggleTheme} user={user} onUpdateUser={handleUpdateUser} />;
      case ViewState.CALENDAR:
        return <CalendarView initialProjects={projects} />;
      case ViewState.PROJECTS:
        return (
            <div className="space-y-12">
                 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6 pb-8 border-b border-brand-border dark:border-slate-800">
                    <div>
                        <h2 className="text-5xl nike-title text-black dark:text-white">Studio Ledger</h2>
                        <p className="text-brand-secondary mt-3 font-medium uppercase text-[10px] tracking-[0.4em]">Managing Deliverables</p>
                    </div>
                 </div>
                <ProjectTable data={projects} onDataChange={updateProjects} />
            </div>
        );
      case ViewState.DASHBOARD:
      default:
        return (
          <div className="space-y-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <span className="text-[10px] font-black tracking-[0.4em] uppercase text-brand-secondary mb-4 block">Studio Console</span>
                <h1 className="text-6xl md:text-8xl nike-title text-black dark:text-white mt-2 leading-[0.85]">
                  CAPTURE<br />
                  <span className="text-brand-secondary opacity-30 italic">OPERATIONS</span>
                </h1>
              </div>
            </div>
            <div className="py-8 border-y border-brand-border dark:border-slate-900 overflow-hidden">
               <InfiniteCarousel items={tickerItems} speed="fast" />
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
              <div className="xl:col-span-1">
                 <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 p-10 h-full rounded-[40px] shadow-sm">
                    <h3 className="text-[10px] font-black text-black dark:text-white uppercase tracking-[0.3em] mb-10 flex items-center gap-3">Activity Log</h3>
                    <ul className="space-y-10 relative">
                        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-brand-border dark:bg-slate-800" />
                        {[
                          { action: 'Gallery Sync', target: 'Portrait #104', time: '5m ago' },
                          { action: 'New Inquiry', target: 'Wedding - Dec', time: '18m ago' },
                          { action: 'Draft Approved', target: 'Video Reel', time: '3h ago' },
                        ].map((item, i) => (
                            <li key={i} className="flex gap-6 items-start relative z-10">
                                <div className="w-4 h-4 mt-1.5 bg-white dark:bg-black border-2 border-black dark:border-white rounded-full"></div>
                                <div>
                                    <p className="text-sm font-bold">{item.action}: <span className="opacity-50">{item.target}</span></p>
                                    <p className="text-[9px] text-brand-secondary mt-1 uppercase font-black">{item.time}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                 </div>
              </div>
            </div>
            <ProjectTable data={projects} onDataChange={updateProjects} />
          </div>
        );
    }
  };

  if (isLoading) return <Intro3D onComplete={handleIntroComplete} />;
  if (!user && !isAuthChecking) return <Login onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-brand-light dark:bg-black text-black dark:text-white transition-colors duration-500 overflow-x-hidden">
      <div className={`fixed inset-0 bg-black/40 backdrop-blur-md z-30 md:hidden transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsSidebarOpen(false)} />
      <Sidebar currentView={currentView} onNavigate={setCurrentView} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} user={user} onLogout={handleLogout} />
      <div className={`relative z-10 flex flex-col min-h-screen transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'ml-0'}`}>
        <Header toggleSidebar={toggleSidebar} isDark={isDark} toggleTheme={toggleTheme} />
        <main className="flex-1 p-6 md:p-16 lg:p-20 max-w-[1600px] mx-auto w-full">
            {renderContent()}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
