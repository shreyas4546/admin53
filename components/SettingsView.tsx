import React from 'react';

interface SettingsViewProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ isDark, toggleTheme }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-light text-slate-900 dark:text-white tracking-tight mb-2">Settings</h2>
        <p className="text-slate-500 dark:text-slate-400">Manage your workspace preferences and application settings.</p>
      </div>

      <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-medium text-slate-900 dark:text-white">Appearance</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Customize how Smith Studio Admin looks on your device.</p>
        </div>
        
        <div className="p-6 flex items-center justify-between">
          <div className="flex gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isDark ? 'bg-slate-800 text-white' : 'bg-orange-100 text-orange-600'}`}>
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                 {isDark ? (
                   <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                 ) : (
                   <circle cx="12" cy="12" r="5" />
                 )}
                 {/* Sun rays for light mode icon */}
                 {!isDark && (
                   <>
                    <path d="M12 1v2" /><path d="M12 21v2" /><path d="M4.22 4.22l1.42 1.42" /><path d="M18.36 18.36l1.42 1.42" /><path d="M1 12h2" /><path d="M21 12h2" /><path d="M4.22 19.78l1.42-1.42" /><path d="M18.36 5.64l1.42-1.42" />
                   </>
                 )}
               </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">Dark Mode</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              </p>
            </div>
          </div>

          <button 
            onClick={toggleTheme}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${isDark ? 'bg-orange-600' : 'bg-slate-200'}`}
          >
            <span
              className={`${
                isDark ? 'translate-x-6' : 'translate-x-1'
              } inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ease-in-out`}
            />
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-sm p-6 flex flex-col items-center text-center py-12">
        <p className="text-slate-400 dark:text-slate-600 text-sm">More settings coming soon to Smith Studio 2.0</p>
      </div>
    </div>
  );
};

export default SettingsView;