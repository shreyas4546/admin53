
import React, { useState } from 'react';
import { Camera, Sparkles, Brain } from './Icons';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mockUsers: Record<string, User> = {
    'admin@smith.studio': { 
      id: 'U-001', 
      name: 'Alex Smith', 
      email: 'admin@smith.studio', 
      role: 'ADMIN',
      bio: 'Lead Creative Director. Obsessed with minimalist architecture and high-contrast visuals.',
      location: 'New Delhi, India',
      phone: '+91 99999 53535'
    },
    'staff@smith.studio': { 
      id: 'U-002', 
      name: 'Jordan Vane', 
      email: 'staff@smith.studio', 
      role: 'OPERATOR',
      bio: 'Operational strategist focusing on rapid post-production pipelines.',
      location: 'Mumbai, India',
      phone: '+91 98888 12121'
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Simulate network delay for "reliability" feel
    setTimeout(() => {
      const user = mockUsers[email];
      if (user && password === 'studio2025') {
        onLogin(user);
      } else {
        setError('IDENTITY VERIFICATION FAILED. CHECK CREDENTIALS.');
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-brand-light dark:bg-black flex items-center justify-center p-6 relative overflow-hidden">
      <div className="scanlines" />
      <div className="noise-overlay" />
      
      {/* Background Decorative 3D elements */}
      <div className="absolute inset-0 perspective-scene opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-black/5 dark:border-white/5 rounded-full animate-spin-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] border border-black/5 dark:border-white/5 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-in-up">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-black dark:bg-white flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <Camera className="w-8 h-8 text-white dark:text-black" />
          </div>
          <h1 className="text-5xl nike-title tracking-tighter mb-2">ACCESS HUB</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-secondary">Terminal Verification Required</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-secondary ml-4">Terminal Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@smith.studio"
              className="w-full bg-white dark:bg-slate-900 border-2 border-transparent focus:border-black dark:focus:border-white rounded-none px-6 py-5 text-sm font-bold tracking-widest outline-none transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-secondary ml-4">Security Key</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-white dark:bg-slate-900 border-2 border-transparent focus:border-black dark:focus:border-white rounded-none px-6 py-5 text-sm font-bold tracking-widest outline-none transition-all"
              required
            />
          </div>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 text-center">
              <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest">{error}</p>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-black dark:bg-white text-white dark:text-black py-6 text-[11px] font-black uppercase tracking-[0.6em] transition-all hover:opacity-80 active:scale-95 disabled:opacity-20 flex items-center justify-center gap-4"
          >
            {loading ? 'SYNCING...' : 'AUTHORIZE'}
            {loading && <div className="w-4 h-4 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin" />}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-brand-border dark:border-slate-800 flex justify-between items-center opacity-40">
           <div className="flex gap-4">
              <Brain className="w-4 h-4" />
              <Sparkles className="w-4 h-4" />
           </div>
           <p className="text-[8px] font-bold uppercase tracking-widest">v2.5_CORE_VERIFIED</p>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-[8px] text-brand-secondary font-black uppercase tracking-widest leading-relaxed">
            Authorized Personnel Only.<br/>
            All interactions are logged for operational security.
          </p>
          <div className="mt-4 flex justify-center gap-4 text-[7px] text-brand-secondary/40 font-bold uppercase tracking-widest">
            <span>Hint: admin@smith.studio / studio2025</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
