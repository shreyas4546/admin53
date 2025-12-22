
import React, { useState, useRef } from 'react';
import { Settings, Video, Brain, Sparkles, ArrowUpRight, Globe, Camera, UserIcon, Check, Edit, MapPin, MessageSquare } from './Icons';
import { User, UserRole } from '../types';

interface SettingsViewProps {
  isDark: boolean;
  toggleTheme: () => void;
  user: User | null;
  onUpdateUser: (user: User) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ isDark, toggleTheme, user, onUpdateUser }) => {
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [role, setRole] = useState<UserRole>(user?.role || 'OPERATOR');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [location, setLocation] = useState(user?.location || '');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'syncing' | 'success'>('idle');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleConfigKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
    }
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    if (!user) return;
    setSaveStatus('syncing');
    
    setTimeout(() => {
      onUpdateUser({
        ...user,
        name,
        email,
        role,
        avatar,
        bio,
        phone,
        location
      });
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-brand-border dark:border-slate-800 pb-10">
        <div>
          <h2 className="text-6xl nike-title text-black dark:text-white tracking-tighter">Terminal Preferences</h2>
          <p className="text-brand-secondary font-black uppercase tracking-[0.4em] text-[10px] mt-4">Workspace Environment & Identity Protocol</p>
        </div>
        <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${saveStatus === 'success' ? 'bg-green-500 animate-ping' : 'bg-green-500'}`}></div>
            <span className="text-[10px] font-black uppercase tracking-widest opacity-40">
                {saveStatus === 'syncing' ? 'Syncing...' : saveStatus === 'success' ? 'Identity Secure' : 'Session Active'}
            </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Summary */}
        <div className="md:col-span-1 space-y-8">
           <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-10 flex flex-col items-center group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-black dark:bg-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative w-32 h-32 mb-6">
                <div className="w-full h-full rounded-full border-4 border-brand-light dark:border-slate-800 overflow-hidden flex items-center justify-center bg-brand-light dark:bg-black group-hover:border-black dark:group-hover:border-white transition-all">
                   {avatar ? (
                     <img src={avatar} className="w-full h-full object-cover" alt="Profile" />
                   ) : (
                     <UserIcon className="w-16 h-16 text-brand-secondary opacity-20" />
                   )}
                </div>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-90 transition-all border-4 border-white dark:border-slate-900"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input type="file" ref={fileInputRef} onChange={handleAvatarUpload} className="hidden" accept="image/*" />
              </div>

              <h3 className="text-xl nike-title text-center leading-tight mb-2 truncate w-full">{name || 'OPERATOR'}</h3>
              <p className="text-[8px] font-black text-brand-secondary uppercase tracking-[0.3em] mb-6">{user?.id}</p>
              
              <div className="w-full h-px bg-brand-border dark:bg-slate-800 mb-6"></div>
              
              <div className="flex flex-col gap-4 w-full">
                 <div className="flex gap-2">
                    <div className="flex-1 bg-brand-light dark:bg-black p-3 rounded-2xl border border-brand-border dark:border-slate-800 text-center">
                        <p className="text-[7px] font-black text-brand-secondary uppercase tracking-widest mb-1">Clearance</p>
                        <p className="text-[9px] font-black uppercase text-black dark:text-white">{role}</p>
                    </div>
                    <div className="flex-1 bg-brand-light dark:bg-black p-3 rounded-2xl border border-brand-border dark:border-slate-800 text-center">
                        <p className="text-[7px] font-black text-brand-secondary uppercase tracking-widest mb-1">Status</p>
                        <p className="text-[9px] font-black uppercase text-green-500">Active</p>
                    </div>
                 </div>
                 {bio && (
                    <div className="bg-brand-light dark:bg-black p-4 rounded-2xl border border-brand-border dark:border-slate-800">
                        <p className="text-[7px] font-black text-brand-secondary uppercase tracking-widest mb-2">Manifesto</p>
                        <p className="text-[10px] text-black dark:text-slate-300 font-medium leading-relaxed line-clamp-3 italic">"{bio}"</p>
                    </div>
                 )}
              </div>
           </div>
        </div>

        {/* Right Column: Identity Form */}
        <div className="md:col-span-2 space-y-8">
           <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-10 md:p-12 shadow-sm transition-all hover:border-black dark:hover:border-white">
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-12 bg-brand-light dark:bg-black rounded-full flex items-center justify-center text-black dark:text-white border border-brand-border dark:border-slate-800">
                  <Edit className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl nike-title">Profile Identity</h3>
                  <p className="text-[9px] font-black text-brand-secondary uppercase tracking-widest mt-1">Operational Identity Configuration</p>
                </div>
              </div>

              <div className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="group relative">
                        <label className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-secondary block mb-2 group-focus-within:text-black dark:group-focus-within:text-white transition-colors">Legal Full Name</label>
                        <input 
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="ALEX SMITH"
                            className="w-full bg-transparent border-b-2 border-brand-border dark:border-slate-800 py-4 text-2xl font-black uppercase tracking-tight outline-none focus:border-black dark:focus:border-white transition-all placeholder:text-brand-border dark:placeholder:text-slate-800"
                        />
                    </div>

                    <div className="group relative">
                        <label className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-secondary block mb-2 group-focus-within:text-black dark:group-focus-within:text-white transition-colors">Operational Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary group-focus-within:text-black dark:group-focus-within:text-white" />
                            <input 
                                type="text"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="NEW DELHI, IND"
                                className="w-full bg-transparent border-b-2 border-brand-border dark:border-slate-800 py-4 pl-7 text-xl font-bold uppercase tracking-tight outline-none focus:border-black dark:focus:border-white transition-all placeholder:text-brand-border dark:placeholder:text-slate-800"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="group relative">
                        <label className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-secondary block mb-2 group-focus-within:text-black dark:group-focus-within:text-white transition-colors">Contact Email</label>
                        <input 
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ALEX@SMITH.STUDIO"
                            className="w-full bg-transparent border-b-2 border-brand-border dark:border-slate-800 py-4 text-xl font-bold uppercase tracking-tight outline-none focus:border-black dark:focus:border-white transition-all placeholder:text-brand-border dark:placeholder:text-slate-800"
                        />
                    </div>

                    <div className="group relative">
                        <label className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-secondary block mb-2 group-focus-within:text-black dark:group-focus-within:text-white transition-colors">Contact Phone</label>
                        <input 
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 99999 99999"
                            className="w-full bg-transparent border-b-2 border-brand-border dark:border-slate-800 py-4 text-xl font-bold uppercase tracking-tight outline-none focus:border-black dark:focus:border-white transition-all placeholder:text-brand-border dark:placeholder:text-slate-800"
                        />
                    </div>
                </div>

                <div className="group relative">
                  <label className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-secondary block mb-2 group-focus-within:text-black dark:group-focus-within:text-white transition-colors">Professional Manifesto / Bio</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-0 top-6 w-4 h-4 text-brand-secondary group-focus-within:text-black dark:group-focus-within:text-white" />
                    <textarea 
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="DEFINE YOUR CREATIVE DIRECTION..."
                        rows={3}
                        className="w-full bg-transparent border-b-2 border-brand-border dark:border-slate-800 py-4 pl-7 text-sm font-medium leading-relaxed outline-none focus:border-black dark:focus:border-white transition-all placeholder:text-brand-border dark:placeholder:text-slate-800 resize-none"
                    />
                  </div>
                </div>

                <div className="group relative">
                  <label className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-secondary block mb-4 group-focus-within:text-black dark:group-focus-within:text-white transition-colors">Organizational Role</label>
                  <div className="flex flex-wrap gap-3">
                    {(['ADMIN', 'OPERATOR', 'EDITOR'] as UserRole[]).map((r) => (
                      <button 
                        key={r}
                        onClick={() => setRole(r)}
                        className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
                          role === r 
                          ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white shadow-xl scale-105' 
                          : 'bg-brand-light dark:bg-black text-brand-secondary border-brand-border dark:border-slate-800 hover:border-black dark:hover:border-white'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    onClick={handleSaveProfile}
                    disabled={saveStatus === 'syncing'}
                    className="w-full py-6 bg-black dark:bg-white text-white dark:text-black rounded-[24px] text-[11px] font-black uppercase tracking-[0.5em] transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-4 shadow-2xl disabled:opacity-50"
                  >
                    {saveStatus === 'syncing' ? (
                      <div className="w-4 h-4 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Check className="w-4 h-4" />
                    )}
                    {saveStatus === 'syncing' ? 'Syncing Profile...' : saveStatus === 'success' ? 'Protocol Saved' : 'Commit Changes'}
                  </button>
                </div>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Appearance Section */}
        <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-10 shadow-sm transition-all hover:border-black dark:hover:border-white group relative overflow-hidden">
          <div className="flex items-center gap-4 mb-10 relative z-10">
            <div className="w-12 h-12 bg-brand-light dark:bg-black rounded-full flex items-center justify-center text-black dark:text-white border border-brand-border dark:border-slate-800">
               <Settings className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl nike-title">Aesthetics</h3>
              <p className="text-[9px] font-black text-brand-secondary uppercase tracking-widest mt-1">UI Surface Customization</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-6 bg-brand-light dark:bg-black rounded-3xl border border-brand-border dark:border-slate-800 relative z-10">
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
