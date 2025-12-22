
import React, { useEffect, useState, useRef } from 'react';
import { Camera } from './Icons';

interface Intro3DProps {
  onComplete: () => void;
}

const Intro3D: React.FC<Intro3DProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const onCompleteRef = useRef(onComplete);

  // Keep ref up to date
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    // Stage 1: Power On
    const t1 = setTimeout(() => setStep(1), 300);
    
    // Stage 2: Brand Kinetic Reveal
    const t2 = setTimeout(() => {
      setStep(2);
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 600);
    }, 1500);
    
    // Stage 3: Fade Out Outro
    const t3 = setTimeout(() => setStep(3), 3500);
    
    // Final: Definitive callback to unmount intro
    const t4 = setTimeout(() => {
      onCompleteRef.current();
    }, 4500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []); // Run exactly once on mount

  return (
    <div className={`fixed inset-0 z-[100] bg-brand-light dark:bg-black flex items-center justify-center overflow-hidden transition-all duration-1000 ${step === 3 ? 'opacity-0 scale-[1.5] blur-3xl pointer-events-none' : 'opacity-100'}`}>
      
      {/* Cinematic Overlays */}
      <div className="scanlines" />
      <div className="noise-overlay" />
      
      {/* Branded Warp Particles */}
      <div className="absolute inset-0 opacity-[0.1] dark:opacity-[0.25] perspective-scene">
         {Array.from({ length: 40 }).map((_, i) => (
           <div 
             key={i}
             className={`absolute w-px ${i % 5 === 0 ? 'bg-orange-500' : 'bg-brand-secondary'}`}
             style={{
               left: `${Math.random() * 100}%`,
               top: `${Math.random() * 100}%`,
               height: `${Math.random() * 200}px`,
               transform: `translateZ(${Math.random() * 1000}px)`,
               opacity: step >= 1 ? 0.6 : 0,
               transition: `all 2s ease-out`,
               animation: step >= 1 ? `float ${Math.random() * 4 + 2}s infinite linear` : 'none'
             }}
           />
         ))}
      </div>

      <div className="perspective-scene relative w-full h-full flex items-center justify-center px-6">
        
        {/* Kinetic Core Cube */}
        <div className={`cube transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${step >= 1 ? 'scale-100 opacity-20' : 'scale-50 opacity-0'}`}>
          {['front', 'back', 'right', 'left', 'top', 'bottom'].map((face) => (
            <div key={face} className={`cube-face ${face} border-brand-border dark:border-slate-800`}>
                <div className="flex flex-col items-center gap-2">
                    <Camera className="w-8 h-8 opacity-20" />
                </div>
            </div>
          ))}
        </div>

        {/* High-Impact Brand Reveal */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 w-full px-4 text-center">
          <div className={`w-full max-w-5xl transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${step >= 2 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-24 scale-95'}`}>
            <div className="relative inline-block w-full">
                <h1 className={`absolute inset-0 text-7xl sm:text-9xl md:text-[14rem] nike-title tracking-[-0.08em] text-orange-500/30 blur-sm animate-glitch pointer-events-none transition-opacity duration-500 ${isGlitching ? 'opacity-100' : 'opacity-0'}`}>
                    SMITH
                </h1>
                
                <h1 className={`text-7xl sm:text-9xl md:text-[14rem] nike-title tracking-[-0.08em] text-black dark:text-white chromatic-text transition-all duration-300 ${isGlitching ? 'animate-glitch' : ''}`}>
                    SMITH
                </h1>
            </div>
            
            <div className={`flex items-center justify-center gap-8 mt-6 transition-all duration-1000 delay-500 ${step >= 2 ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
              <div className="flex flex-col items-center">
                <p className="text-[10px] sm:text-[12px] font-black uppercase tracking-[1em] text-brand-secondary">STUDIO OPERATIONS</p>
                <div className="w-12 h-px bg-brand-border dark:bg-slate-800 mt-4" />
              </div>
            </div>
          </div>
        </div>

        {/* HUD Elements */}
        <div className="absolute top-12 left-12 font-mono z-30">
            <div className={`flex items-center gap-3 text-[10px] font-bold text-black dark:text-white transition-all duration-500 ${step >= 1 ? 'opacity-100' : 'opacity-0'}`}>
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                <span>CORE_INIT</span>
            </div>
        </div>
      </div>

      {/* Bypass Action */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full px-6 flex justify-center z-[120]">
        <button 
            onClick={() => onCompleteRef.current()}
            className="w-full max-xs sm:w-auto px-12 py-5 bg-white/5 dark:bg-black/20 backdrop-blur-xl border border-black/10 dark:border-white/10 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black rounded-none text-[9px] font-black uppercase tracking-[0.5em] transition-all active:scale-95 shadow-2xl"
        >
            Bypass Sequence
        </button>
      </div>

      {/* Brand Flash */}
      <div className={`absolute inset-0 bg-white dark:bg-white pointer-events-none transition-opacity duration-300 ${isGlitching ? 'opacity-10' : 'opacity-0'}`} />
    </div>
  );
};

export default Intro3D;
