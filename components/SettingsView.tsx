
import React from 'react';
// Added missing Globe import
import { Settings, Video, Brain, Sparkles, ArrowUpRight, Globe } from './Icons';

interface SettingsViewProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ isDark, toggleTheme }) => {
  const handleConfigKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-brand-border dark:border-slate-800 pb-10">
        <div>
          <h2 className="text-6xl nike-title text-black dark:text-white tracking-tighter">Terminal Preferences</h2>
          <p className="text-brand-secondary font-black uppercase tracking-[0.4em] text-[10px] mt-4">Workspace Environment & System Protocols</p>
        </div>
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Session Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Appearance Section */}
        <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-10 shadow-sm transition-all hover:border-black dark:hover:border-white">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 bg-brand-light dark:bg-black rounded-full flex items-center justify-center text-black dark:text-white border border-brand-border dark:border-slate-800">
               <Settings className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl nike-title">Aesthetics</h3>
              <p className="text-[9px] font-black text-brand-secondary uppercase tracking-widest mt-1">UI Surface Customization</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-6 bg-brand-light dark:bg-black rounded-3xl border border-brand-border dark:border-slate-800">
            <div className="flex flex-col">
              <p className="text-xs font-black uppercase tracking-widest text-black dark:text-white">Dark Mode Protocol</p>
              <p className="text-[9px] text-brand-secondary uppercase tracking-widest mt-1">High-Contrast Workspace</p>
            </div>

            <button 
              onClick={toggleTheme}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-all focus:outline-none ${isDark ? 'bg-white' : 'bg-black'}`}
            >
              <span
                className={`${
                  isDark ? 'translate-x-7 bg-black' : 'translate-x-1 bg-white'
                } inline-block h-6 w-6 transform rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-xl`}
              />
            </button>
          </div>
        </div>

        {/* Media Engines / Paid Key Selection */}
        <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-10 shadow-sm transition-all hover:border-black dark:hover:border-white">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 bg-brand-light dark:bg-black rounded-full flex items-center justify-center text-orange-500 border border-brand-border dark:border-slate-800">
               <Video className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl nike-title">Media Engines</h3>
              <p className="text-[9px] font-black text-brand-secondary uppercase tracking-widest mt-1">High-Fidelity Assets</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <button 
              onClick={handleConfigKey}
              className="w-full flex items-center justify-between p-6 bg-black text-white dark:bg-white dark:text-black rounded-3xl border-none hover:scale-[1.02] transition-all active:scale-95 group shadow-xl"
            >
              <div className="text-left">
                <p className="text-xs font-black uppercase tracking-widest">Update AI Key</p>
                <p className="text-[9px] opacity-60 uppercase tracking-widest mt-1">Required for Veo & 4K Imaging</p>
              </div>
              <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>

            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between p-6 bg-brand-light dark:bg-black rounded-3xl border border-brand-border dark:border-slate-800 hover:border-black dark:hover:border-white transition-all group"
            >
              <div className="text-left">
                <p className="text-xs font-black uppercase tracking-widest text-black dark:text-white">Billing Docs</p>
                <p className="text-[9px] text-brand-secondary uppercase tracking-widest mt-1">Verify GCP Project status</p>
              </div>
              <Globe className="w-5 h-5 text-brand-secondary opacity-40 group-hover:opacity-100" />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-brand-light dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-12 text-center py-24 group overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] nike-title text-[15rem] pointer-events-none select-none group-hover:opacity-[0.04] transition-opacity">
          CORE
        </div>
        <div className="relative z-10 flex flex-col items-center">
            <Brain className="w-16 h-16 text-brand-secondary opacity-20 mb-8" />
            <p className="text-brand-secondary dark:text-slate-500 text-[10px] font-black uppercase tracking-[0.8em] translate-x-[0.4em]">Additional Protocols Pending</p>
            <p className="text-[8px] text-brand-secondary/40 font-bold uppercase tracking-widest mt-4">Smith Studio Operations Terminal v2.5.0-Final</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
