
import React, { useEffect, useState } from 'react';
import { Camera } from './Icons';

interface Intro3DProps {
  onComplete: () => void;
}

const Intro3D: React.FC<Intro3DProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Stage 1: Initial flash/zoom
    const t1 = setTimeout(() => setStep(1), 800);
    // Stage 2: Reveal logo
    const t2 = setTimeout(() => setStep(2), 2200);
    // Stage 3: Shatter/Outro
    const t3 = setTimeout(() => setStep(3), 4200);
    // Finish
    const t4 = setTimeout(() => onComplete(), 5200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[100] bg-brand-light dark:bg-black flex items-center justify-center overflow-hidden transition-all duration-1000 ${step === 3 ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100'}`}>
      
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none">
        <div className="h-full w-full" style={{ backgroundImage: 'linear-gradient(to right, #757575 1px, transparent 1px), linear-gradient(to bottom, #757575 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="perspective-scene relative w-full h-full flex items-center justify-center">
        
        {/* Kinetic 3D Cube */}
        <div className={`cube transition-all duration-1000 ease-out ${step >= 1 ? 'scale-100 opacity-100' : 'scale-150 opacity-0'}`}>
          <div className="cube-face front"><Camera className="w-12 h-12 opacity-20" /></div>
          <div className="cube-face back"><Camera className="w-12 h-12 opacity-20" /></div>
          <div className="cube-face right"><Camera className="w-12 h-12 opacity-20" /></div>
          <div className="cube-face left"><Camera className="w-12 h-12 opacity-20" /></div>
          <div className="cube-face top"><Camera className="w-12 h-12 opacity-20" /></div>
          <div className="cube-face bottom"><Camera className="w-12 h-12 opacity-20" /></div>
        </div>

        {/* Central Brand Reveal */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${step >= 2 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-90'}`}>
            <h1 className="text-8xl md:text-[12rem] nike-title tracking-tighter text-black dark:text-white intro-text-3d">
              SMITH
            </h1>
            <div className="flex items-center justify-center gap-6 mt-4">
              <span className="h-px w-20 bg-brand-secondary/30"></span>
              <p className="text-[11px] font-black uppercase tracking-[1em] text-brand-secondary translate-x-[0.5em]">STUDIO 2.0</p>
              <span className="h-px w-20 bg-brand-secondary/30"></span>
            </div>
          </div>
        </div>

        {/* Shutter Effect Lines */}
        <div className={`absolute inset-0 pointer-events-none flex items-center justify-center transition-opacity duration-500 ${step >= 1 ? 'opacity-100' : 'opacity-0'}`}>
           <div className="w-[800px] h-[800px] border border-brand-secondary/10 rounded-full animate-spin-slow"></div>
           <div className="absolute w-[600px] h-[600px] border border-brand-secondary/20 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
        </div>

        {/* Technical Data Overlays */}
        <div className="absolute top-12 left-12 text-[9px] font-black uppercase tracking-widest text-brand-secondary opacity-40">
           System: CAPTURE_v2.0<br/>
           Status: SYNCING_LEDGER<br/>
           Buffer: 1024_OK
        </div>
        <div className="absolute bottom-12 right-12 text-[9px] font-black uppercase tracking-widest text-brand-secondary opacity-40 text-right">
           Operation: DASHBOARD_INIT<br/>
           Auth: SESSION_LOCKED<br/>
           UID: {Math.random().toString(16).substr(2, 8).toUpperCase()}
        </div>
      </div>

      {/* Manual Skip Button */}
      <button 
        onClick={onComplete}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 px-8 py-3 bg-black/5 dark:bg-white/5 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black border border-brand-border dark:border-slate-800 rounded-full text-[9px] font-black uppercase tracking-[0.3em] transition-all"
      >
        Skip Intro
      </button>
    </div>
  );
};

export default Intro3D;
