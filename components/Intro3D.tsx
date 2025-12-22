
import React, { useEffect, useState } from 'react';
import { Camera } from './Icons';

interface Intro3DProps {
  onComplete: () => void;
}

const Intro3D: React.FC<Intro3DProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Stage 1: Power On / Core Initialization
    const t1 = setTimeout(() => setStep(1), 400);
    // Stage 2: Brand Kinetic Reveal
    const t2 = setTimeout(() => setStep(2), 2000);
    // Stage 3: Flash / Dissolve to Dashboard
    const t3 = setTimeout(() => setStep(3), 4800);
    // Cleanup
    const t4 = setTimeout(() => onComplete(), 5800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[100] bg-brand-light dark:bg-black flex items-center justify-center overflow-hidden transition-all duration-1000 ${step === 3 ? 'opacity-0 scale-150 pointer-events-none' : 'opacity-100'}`}>
      
      {/* Cinematic Overlays */}
      <div className="scanlines" />
      <div className="noise-overlay" />
      
      {/* Brand Accent Light Sweep */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        <div className="absolute top-0 h-full w-[400px] bg-orange-500/10 dark:bg-orange-500/5 blur-[120px] animate-lens-sweep" />
      </div>

      {/* Branded Warp Particles (White & Brand Orange) */}
      <div className="absolute inset-0 opacity-[0.1] dark:opacity-[0.25] perspective-scene">
         {Array.from({ length: 50 }).map((_, i) => (
           <div 
             key={i}
             className={`absolute w-px ${i % 5 === 0 ? 'bg-orange-500' : 'bg-brand-secondary'}`}
             style={{
               left: `${Math.random() * 100}%`,
               top: `${Math.random() * 100}%`,
               height: `${Math.random() * 250}px`,
               transform: `translateZ(${Math.random() * 1200}px)`,
               opacity: step >= 1 ? 0.8 : 0,
               transition: `all ${Math.random() * 2 + 1}s ease-out`,
               animation: step >= 1 ? `float ${Math.random() * 4 + 2}s infinite linear` : 'none'
             }}
           />
         ))}
      </div>

      <div className="perspective-scene relative w-full h-full flex items-center justify-center px-6">
        
        {/* Branded Kinetic Core Cube */}
        <div className={`cube transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${step >= 1 ? 'scale-100 opacity-20' : 'scale-50 opacity-0'}`}>
          {['front', 'back', 'right', 'left', 'top', 'bottom'].map((face) => (
            <div key={face} className={`cube-face ${face} border-brand-border dark:border-slate-800`}>
                <div className="flex flex-col items-center gap-2">
                    <Camera className="w-8 h-8 opacity-20" />
                    <span className="text-[6px] font-black uppercase tracking-[0.5em] opacity-10">SMITH_STUDIO_2.0</span>
                </div>
            </div>
          ))}
        </div>

        {/* High-Impact Brand Reveal */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 w-full px-4 text-center">
          <div className={`w-full max-w-5xl transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${step >= 2 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-24 scale-90'}`}>
            <div className="relative inline-block w-full">
                {/* Secondary Ghost Layer for Glitch depth */}
                {step === 2 && (
                    <h1 className="absolute inset-0 text-7xl sm:text-9xl md:text-[14rem] nike-title tracking-[-0.08em] text-orange-500/30 blur-sm animate-glitch pointer-events-none">
                        SMITH
                    </h1>
                )}
                
                <h1 className={`text-7xl sm:text-9xl md:text-[14rem] nike-title tracking-[-0.08em] text-black dark:text-white chromatic-text ${step === 2 ? 'animate-glitch' : ''}`}>
                {"SMITH".split('').map((char, i) => (
                    <span 
                        key={i} 
                        className="inline-block transition-all duration-1000"
                        style={{ 
                            transitionDelay: `${i * 120}ms`,
                            transform: step >= 2 ? 'translateY(0)' : 'translateY(120px)',
                            opacity: step >= 2 ? 1 : 0
                        }}
                    >
                        {char}
                    </span>
                ))}
                </h1>
            </div>
            
            <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-4 sm:mt-6 transition-all duration-1000 delay-800 ${step >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
              <span className="hidden sm:block h-[1px] w-20 bg-brand-border dark:border-slate-800"></span>
              <div className="flex flex-col items-center">
                <p className="text-[10px] sm:text-[12px] font-black uppercase tracking-[0.8em] sm:tracking-[1.4em] text-brand-secondary sm:translate-x-[0.7em]">STUDIO OPERATIONS</p>
                <p className="text-[8px] font-bold text-orange-500 uppercase tracking-[0.4em] sm:tracking-[0.6em] sm:translate-x-[0.3em] mt-2">PREMIUM_CORE_v2.5</p>
              </div>
              <span className="hidden sm:block h-[1px] w-20 bg-brand-border dark:border-slate-800"></span>
            </div>
          </div>
        </div>

        {/* Shutter Blades Visualization */}
        <div className={`absolute inset-0 pointer-events-none flex items-center justify-center transition-all duration-1000 ${step >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-150'}`}>
           <div className="w-[300px] sm:w-[1100px] h-[300px] sm:h-[1100px] border-[0.5px] border-black/5 dark:border-white/5 rounded-full animate-spin-slow"></div>
           <div className="absolute w-[250px] sm:w-[900px] h-[250px] sm:h-[900px] border-[1px] border-orange-500/5 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>
           <div className="absolute w-[200px] sm:w-[700px] h-[200px] sm:h-[700px] border-[3px] border-dashed border-black/5 dark:border-white/5 rounded-full animate-spin-slow"></div>
        </div>

        {/* Studio Operations HUD - Hidden on very small screens for clarity */}
        <div className="hidden sm:block absolute top-12 left-12 font-mono space-y-3 z-30">
            <div className={`flex items-center gap-3 text-[10px] font-bold text-black dark:text-white transition-all duration-500 ${step >= 1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                <span>SMITH_OS_KERNEL_INIT</span>
            </div>
            <div className={`text-[9px] text-brand-secondary uppercase tracking-widest transition-all duration-500 delay-300 ${step >= 1 ? 'opacity-60 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                SENSORS: ONLINE<br/>
                PIPELINE: VEO_DYNAMIC_RENDER<br/>
                STORAGE: RAID_ACTIVE_12TB
            </div>
        </div>

        <div className="hidden sm:block absolute bottom-12 right-12 text-right font-mono space-y-3 z-30">
            <div className={`text-[10px] font-bold text-black dark:text-white transition-all duration-500 delay-700 ${step >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                APERTURE_SYNC: LOCKED
            </div>
            <div className={`text-[9px] text-brand-secondary uppercase tracking-widest transition-all duration-500 delay-1000 ${step >= 2 ? 'opacity-60 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                LOCATION: STUDIO_PRIMARY<br/>
                ENCRYPT: BIOMETRIC_PASSED<br/>
                ADMIN: ALEX_SMITH
            </div>
        </div>
      </div>

      {/* Immediate Access Action */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full px-6 flex justify-center z-[120]">
        <button 
            onClick={onComplete}
            className="w-full max-w-xs sm:w-auto px-12 py-5 bg-white/5 dark:bg-black/20 backdrop-blur-xl border border-black/10 dark:border-white/10 hover:border-orange-500/50 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded-none text-[9px] font-black uppercase tracking-[0.5em] transition-all hover:scale-110 active:scale-95 group shadow-2xl"
        >
            <span className="relative z-10">Bypass Sequence</span>
            <div className="absolute inset-0 bg-orange-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-10" />
        </button>
      </div>

      {/* Brand Flash on Final Reveal */}
      <div className={`absolute inset-0 bg-orange-500 dark:bg-orange-600 pointer-events-none transition-opacity duration-300 ${step === 2 ? 'opacity-10' : 'opacity-0'}`} />
    </div>
  );
};

export default Intro3D;
