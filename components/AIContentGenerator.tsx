
import React, { useState, useRef, useEffect } from 'react';
import { 
  generateStudioContent, 
  generateStudioImage, 
  editStudioImage, 
  generateStudioVideo, 
  analyzeAsset, 
  searchGrounding, 
  mapsGrounding, 
  generateTTS 
} from '../services/geminiService';
import { 
  Sparkles, Camera, Upload, Trash2, X, Video, Mic, Globe, MapPin, 
  ChevronDown, MessageSquare, Brain, Search, Play, Volume2
} from './Icons';

type AIMode = 'text' | 'image' | 'video' | 'intelligence' | 'grounding';

const AIContentGenerator: React.FC = () => {
  const [mode, setMode] = useState<AIMode>('text');
  const [prompt, setPrompt] = useState('');
  const [textType, setTextType] = useState<'blog' | 'caption' | 'email' | 'thinking'>('caption');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [aspectRatio, setAspectRatio] = useState<string>('1:1');
  
  const [resultText, setResultText] = useState('');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [resultVideo, setResultVideo] = useState<string | null>(null);
  const [resultSources, setResultSources] = useState<any[]>([]);
  const [sourceAsset, setSourceAsset] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSourceAsset(reader.result as string);
        setResultImage(null); 
        setResultVideo(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearResults = () => {
    setResultText('');
    setResultImage(null);
    setResultVideo(null);
    setResultSources([]);
    setSourceAsset(null);
    setPrompt('');
    setError(null);
  };

  const handleGrounding = async (type: 'search' | 'maps') => {
    if (!prompt.trim()) { setError('INPUT REQUIRED'); return; }
    setLoading(true);
    setLoadingMsg(type === 'search' ? 'Searching web records...' : 'Querying geospatial data...');
    try {
      if (type === 'search') {
        const res = await searchGrounding(prompt);
        setResultText(res.text);
        setResultSources(res.sources);
      } else {
        // Guideline: For maps grounding, try to include user location
        let lat, lng;
        if ("geolocation" in navigator) {
            try {
                const pos = await new Promise<GeolocationPosition>((res, rej) => navigator.geolocation.getCurrentPosition(res, rej));
                lat = pos.coords.latitude;
                lng = pos.coords.longitude;
            } catch (e) {
                console.debug("Location access denied or unavailable", e);
            }
        }
        const res = await mapsGrounding(prompt, lat, lng);
        setResultText(res.text);
        setResultSources(res.sources);
      }
    } catch (err: any) { 
        if (err?.message?.includes('Requested entity was not found')) {
            setError("API KEY ERROR. PLEASE RE-SELECT KEY.");
            if (typeof window.aistudio !== 'undefined') window.aistudio.openSelectKey();
        } else {
            setError("Grounding session failure."); 
        }
    }
    finally { setLoading(false); }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() && !sourceAsset) { setError('INPUT REQUIRED'); return; }
    setLoading(true);
    setLoadingMsg('Processing Pipeline...');
    setError(null);
    try {
      if (mode === 'text') {
        const content = await generateStudioContent(prompt, textType);
        setResultText(content);
      } else if (mode === 'image') {
        if (sourceAsset) {
          const edited = await editStudioImage(sourceAsset, prompt || "Enhance visual quality");
          setResultImage(edited);
        } else {
          const image = await generateStudioImage(prompt, imageSize, aspectRatio);
          setResultImage(image);
        }
      } else if (mode === 'video') {
        setLoadingMsg('Veo generating video... this may take a moment.');
        const video = await generateStudioVideo(prompt, (aspectRatio === '16:9' || aspectRatio === '9:16' ? aspectRatio : '16:9') as any);
        setResultVideo(video);
      } else if (mode === 'intelligence') {
        if (sourceAsset) {
          setLoadingMsg('Pro analyzing visual data...');
          const analysis = await analyzeAsset(sourceAsset, prompt || "Analyze this asset for Smith Studio quality standards.");
          setResultText(analysis);
        } else {
          setLoadingMsg('Pro generating intelligence response...');
          const response = await generateStudioContent(prompt, 'thinking');
          setResultText(response);
        }
      }
    } catch (err: any) {
      // Guideline: Handle "Requested entity was not found" by prompting for key re-selection
      if (err?.message?.includes('Requested entity was not found')) {
        setError("API KEY VALIDATION FAILED. RE-SELECTING...");
        if (typeof window.aistudio !== 'undefined') window.aistudio.openSelectKey();
      } else {
        setError("SYNC ERROR. REFRESH SESSION.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:h-[calc(100vh-220px)] animate-fade-in-up">
      {/* Input Module */}
      <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-10 flex flex-col h-full shadow-sm transition-all hover:border-black dark:hover:border-white">
        <div className="mb-10 flex justify-between items-start">
            <div>
              <h2 className="text-4xl nike-title text-black dark:text-white">Studio Engine</h2>
              <p className="text-brand-secondary text-[10px] mt-2 font-black uppercase tracking-[0.4em]">Integrated Intelligence Matrix</p>
            </div>
            {(resultText || resultImage || resultVideo || sourceAsset || prompt) && (
              <button onClick={clearResults} className="p-3 hover:bg-brand-light dark:hover:bg-black rounded-full transition-all text-brand-secondary">
                <X className="w-5 h-5" />
              </button>
            )}
        </div>

        {/* Global Hub Navigation */}
        <div className="flex gap-8 mb-10 overflow-x-auto no-scrollbar border-b border-brand-border dark:border-slate-800 shrink-0">
            {[
              { id: 'text', label: 'Copy', icon: Sparkles },
              { id: 'image', label: 'Visuals', icon: Camera },
              { id: 'video', label: 'Veo', icon: Video },
              { id: 'intelligence', label: 'Pro', icon: Brain },
              { id: 'grounding', label: 'Ground', icon: Globe },
            ].map((m) => (
              <button 
                  key={m.id}
                  onClick={() => { setMode(m.id as AIMode); setError(null); }}
                  className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest pb-4 transition-all relative shrink-0 ${mode === m.id ? 'text-black dark:text-white' : 'text-brand-secondary opacity-40 hover:opacity-100'}`}
              >
                  <m.icon className="w-3.5 h-3.5" />
                  {m.label}
                  {mode === m.id && <div className="absolute bottom-0 left-0 w-full h-[3px] bg-black dark:bg-white" />}
              </button>
            ))}
        </div>

        {/* Sub-Controls */}
        <div className="mb-8 space-y-6">
          {mode === 'text' && (
            <div className="flex flex-wrap gap-3">
              {(['caption', 'blog', 'email', 'thinking'] as const).map((t) => (
                  <button
                  key={t}
                  onClick={() => setTextType(t)}
                  className={`px-5 py-2.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border transition-all ${
                      textType === t 
                      ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' 
                      : 'text-brand-secondary border-brand-border dark:border-slate-800 hover:border-brand-secondary'
                  }`}
                  >
                  {t}
                  </button>
              ))}
            </div>
          )}

          {(mode === 'image' || mode === 'video') && (
            <div className="flex flex-wrap gap-4 items-center">
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-4 px-8 py-3 bg-brand-light dark:bg-black border border-brand-border dark:border-slate-800 rounded-full text-[9px] font-black uppercase tracking-[0.2em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
              >
                <Upload className="w-4 h-4" />
                {sourceAsset ? 'Asset Locked' : 'Input Asset'}
              </button>
              
              {mode === 'image' && (
                <div className="flex items-center gap-2">
                  <select 
                    value={imageSize} 
                    onChange={(e) => setImageSize(e.target.value as any)}
                    className="bg-brand-light dark:bg-black border-none rounded-full px-4 py-2 text-[9px] font-black uppercase tracking-widest"
                  >
                    <option value="1K">1K Res</option>
                    <option value="2K">2K Pro</option>
                    <option value="4K">4K Ultra</option>
                  </select>
                  <select 
                    value={aspectRatio} 
                    onChange={(e) => setAspectRatio(e.target.value)}
                    className="bg-brand-light dark:bg-black border-none rounded-full px-4 py-2 text-[9px] font-black uppercase tracking-widest"
                  >
                    <option value="1:1">1:1 Square</option>
                    <option value="4:3">4:3 Photo</option>
                    <option value="16:9">16:9 Cinema</option>
                    <option value="9:16">9:16 Social</option>
                    <option value="21:9">21:9 UltraWide</option>
                  </select>
                </div>
              )}
            </div>
          )}

          {mode === 'grounding' && (
            <div className="flex gap-4">
               <button onClick={() => handleGrounding('search')} className="flex items-center gap-2 px-6 py-3 border-2 border-black dark:border-white rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
                 <Search className="w-4 h-4" /> Live Search
               </button>
               <button onClick={() => handleGrounding('maps')} className="flex items-center gap-2 px-6 py-3 border-2 border-brand-secondary rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-brand-secondary hover:text-white transition-all">
                 <MapPin className="w-4 h-4" /> Maps Probe
               </button>
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col gap-6">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                mode === 'text' ? "Define content scope..." : 
                mode === 'image' ? (sourceAsset ? "Apply mutation (e.g. 'Remove background person')" : "Visualize new concept...") :
                mode === 'video' ? "Describe cinematic motion..." :
                mode === 'intelligence' ? (sourceAsset ? "Analyze asset for quality..." : "Complex task query...") :
                "Enter grounding query..."
              }
              className="w-full h-full bg-transparent border-none p-0 text-2xl text-black dark:text-white focus:outline-none focus:ring-0 placeholder:text-brand-border dark:placeholder:text-slate-800 placeholder:font-black resize-none font-bold"
            />
            
            {sourceAsset && (
              <div className="relative w-40 h-40 rounded-[32px] overflow-hidden border-2 border-brand-border group animate-fade-in shadow-lg">
                <img src={sourceAsset} className="w-full h-full object-cover" alt="Source" />
                <button 
                  onClick={() => setSourceAsset(null)}
                  className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-6 h-6 text-white" />
                </button>
              </div>
            )}
        </div>

        <div className="mt-10">
            {error && <p className="text-rose-600 text-[10px] font-black uppercase mb-6 tracking-widest">{error}</p>}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`w-full py-6 text-[12px] font-black uppercase tracking-[0.4em] rounded-[30px] transition-all disabled:opacity-20 flex items-center justify-center gap-4 active:scale-[0.98] shadow-2xl
                ${loading ? 'bg-brand-secondary text-white' : 'bg-black dark:bg-white text-white dark:text-black'}
              `}
            >
              {loading ? loadingMsg : (sourceAsset ? 'Apply Mutation' : (mode === 'grounding' ? 'Grounding Standby' : 'Execute Sync'))}
              {loading && <div className="w-4 h-4 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin"></div>}
            </button>
        </div>
      </div>

      {/* Result Module */}
      <div className="bg-brand-light dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-12 flex flex-col h-full relative overflow-hidden group/res">
        {/* Subtle decorative identifier */}
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] nike-title text-[12rem] pointer-events-none select-none group-hover/res:opacity-[0.04] transition-opacity">
          {mode.toUpperCase()}
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col relative z-10">
            {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center">
                    <div className="w-20 h-20 border-[4px] border-brand-border dark:border-slate-800 border-t-black dark:border-t-white rounded-full animate-spin" />
                    <p className="mt-10 text-[11px] font-black uppercase tracking-[0.6em] text-brand-secondary animate-pulse">{loadingMsg}</p>
                </div>
            ) : mode === 'image' && resultImage ? (
                <div className="flex-1 flex flex-col items-center justify-center animate-fade-in p-4">
                    <div className="relative group/img">
                      <img src={resultImage} alt="Result" className="max-h-[600px] w-auto rounded-[40px] shadow-2xl border-4 border-white dark:border-black" />
                      <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/5 transition-colors rounded-[40px] pointer-events-none" />
                    </div>
                    <button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = resultImage || '';
                        link.download = `smith-asset-${Date.now()}.png`;
                        link.click();
                      }}
                      className="mt-12 flex items-center gap-3 px-10 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:scale-105 transition-all active:scale-95"
                    >
                      Export Mastering
                    </button>
                </div>
            ) : mode === 'video' && resultVideo ? (
                <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
                    <video 
                      src={resultVideo} 
                      controls 
                      autoPlay 
                      className="max-h-[600px] w-full rounded-[40px] shadow-2xl border-4 border-white dark:border-black bg-black"
                    />
                    <p className="mt-8 text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Veo 3.1 Fast Render</p>
                </div>
            ) : resultText ? (
                <div className="prose prose-invert max-w-none animate-fade-in">
                    <div className="text-black dark:text-slate-300 font-bold leading-relaxed text-xl whitespace-pre-wrap">{resultText}</div>
                    {resultSources.length > 0 && (
                      <div className="mt-12 pt-8 border-t border-brand-border dark:border-slate-800">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-secondary mb-6">Grounding Sources</p>
                        <div className="grid grid-cols-1 gap-4">
                          {resultSources.map((s, i) => (
                            <a key={i} href={s.web?.uri || s.maps?.uri} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-5 bg-white dark:bg-black rounded-3xl border border-brand-border dark:border-slate-800 hover:border-black dark:hover:border-white transition-all group/source">
                              <span className="text-[10px] font-bold uppercase tracking-widest truncate max-w-xs">{s.web?.title || s.maps?.title || 'External Intelligence'}</span>
                              <Play className="w-3.5 h-3.5 opacity-0 group-hover/source:opacity-100 transition-all" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center opacity-10">
                  <Sparkles className="w-32 h-32 text-black dark:text-white" />
                  <div className="mt-8 text-brand-secondary font-black text-[12px] uppercase tracking-[1em] translate-x-[0.5em]">System Ready</div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AIContentGenerator;
