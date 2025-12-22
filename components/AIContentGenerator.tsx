
import React, { useState, useRef } from 'react';
import { 
  generateStudioContent, 
  generateStudioImage, 
  editStudioImage, 
  generateStudioVideo, 
  analyzeAsset, 
  searchGrounding, 
  mapsGrounding 
} from '../services/geminiService';
import { 
  Sparkles, Camera, Upload, Trash2, X, Video, Globe, MapPin, 
  Brain, Search, Play, Check, Settings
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
  const [showKeyConfig, setShowKeyConfig] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const applyFormatting = (prefix: string, suffix: string = '') => {
    if (!textareaRef.current) return;
    const { selectionStart, selectionEnd } = textareaRef.current;
    const selectedText = prompt.substring(selectionStart, selectionEnd);
    const beforeText = prompt.substring(0, selectionStart);
    const afterText = prompt.substring(selectionEnd);
    
    const newText = `${beforeText}${prefix}${selectedText}${suffix}${afterText}`;
    setPrompt(newText);
    
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(
          selectionStart + prefix.length,
          selectionEnd + prefix.length
        );
      }
    }, 10);
  };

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
    setShowKeyConfig(false);
  };

  const handleOpenKeyConfig = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setError(null);
      setShowKeyConfig(false);
      // Guidelines: Proceed assuming selection was successful
    }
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
        setError("Grounding session failure."); 
    }
    finally { setLoading(false); }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() && !sourceAsset) { setError('INPUT REQUIRED'); return; }
    setLoading(true);
    setLoadingMsg('Processing Pipeline...');
    setError(null);
    setShowKeyConfig(false);
    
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
      console.error("AI Generation Error Details:", err);
      const errorStr = typeof err === 'string' ? err : JSON.stringify(err);
      
      if (errorStr.includes("Requested entity was not found") || errorStr.includes("NOT_FOUND") || (err.status === 404)) {
        setError("ENGINE ACCESS ERROR: This premium model requires a Paid API Key from a billing-enabled project.");
        setShowKeyConfig(true);
      } else {
        setError("SYNC ERROR. REFRESH SESSION.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:h-[calc(100vh-220px)] animate-fade-in-up">
      <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-8 md:p-10 flex flex-col h-full shadow-sm transition-all hover:border-black dark:hover:border-white">
        <div className="mb-8 flex justify-between items-start">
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

        <div className="flex gap-8 mb-8 overflow-x-auto no-scrollbar border-b border-brand-border dark:border-slate-800 shrink-0">
            {[
              { id: 'text', label: 'Copy', icon: Sparkles },
              { id: 'image', label: 'Visuals', icon: Camera },
              { id: 'video', label: 'Veo', icon: Video },
              { id: 'intelligence', label: 'Pro', icon: Brain },
              { id: 'grounding', label: 'Ground', icon: Globe },
            ].map((m) => (
              <button 
                  key={m.id}
                  onClick={() => { setMode(m.id as AIMode); setError(null); setShowKeyConfig(false); }}
                  className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest pb-4 transition-all relative shrink-0 ${mode === m.id ? 'text-black dark:text-white' : 'text-brand-secondary opacity-40 hover:opacity-100'}`}
              >
                  <m.icon className="w-3.5 h-3.5" />
                  {m.label}
                  {mode === m.id && <div className="absolute bottom-0 left-0 w-full h-[3px] bg-black dark:bg-white" />}
              </button>
            ))}
        </div>

        <div className="mb-6 space-y-4">
          <div className="flex flex-wrap gap-2 pb-4 border-b border-brand-border/50 dark:border-slate-800/50">
             <button onClick={() => applyFormatting('**', '**')} className="px-3 py-1.5 bg-brand-light dark:bg-black text-[9px] font-black uppercase tracking-widest border border-brand-border dark:border-slate-800 hover:border-black dark:hover:border-white transition-all rounded-lg">Bold</button>
             <button onClick={() => applyFormatting('*', '*')} className="px-3 py-1.5 bg-brand-light dark:bg-black text-[9px] font-black uppercase tracking-widest border border-brand-border dark:border-slate-800 hover:border-black dark:hover:border-white transition-all rounded-lg italic">Italic</button>
             <button onClick={() => applyFormatting('\n- ')} className="px-3 py-1.5 bg-brand-light dark:bg-black text-[9px] font-black uppercase tracking-widest border border-brand-border dark:border-slate-800 hover:border-black dark:hover:border-white transition-all rounded-lg">List</button>
             <button onClick={() => applyFormatting('`', '`')} className="px-3 py-1.5 bg-brand-light dark:bg-black text-[9px] font-black uppercase tracking-widest border border-brand-border dark:border-slate-800 hover:border-black dark:hover:border-white transition-all rounded-lg">Code</button>
          </div>

          {mode === 'text' && (
            <div className="flex flex-wrap gap-2">
              {(['caption', 'blog', 'email', 'thinking'] as const).map((t) => (
                  <button
                  key={t}
                  onClick={() => setTextType(t)}
                  className={`px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border transition-all ${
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
                className="flex items-center gap-4 px-6 py-2.5 bg-brand-light dark:bg-black border border-brand-border dark:border-slate-800 rounded-full text-[9px] font-black uppercase tracking-[0.2em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
              >
                <Upload className="w-4 h-4" />
                {sourceAsset ? 'Asset Locked' : 'Input Asset'}
              </button>
              
              {mode === 'image' && (
                <div className="flex items-center gap-2">
                  <select value={imageSize} onChange={(e) => setImageSize(e.target.value as any)} className="bg-brand-light dark:bg-black border-none rounded-full px-4 py-2 text-[9px] font-black uppercase tracking-widest">
                    <option value="1K">1K Res</option><option value="2K">2K Pro</option><option value="4K">4K Ultra</option>
                  </select>
                  <select value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)} className="bg-brand-light dark:bg-black border-none rounded-full px-4 py-2 text-[9px] font-black uppercase tracking-widest">
                    <option value="1:1">1:1 Square</option><option value="4:3">4:3 Photo</option><option value="16:9">16:9 Cinema</option><option value="9:16">9:16 Social</option>
                  </select>
                </div>
              )}
            </div>
          )}

          {mode === 'grounding' && (
            <div className="flex gap-4">
               <button onClick={() => handleGrounding('search')} className="flex items-center gap-2 px-5 py-2.5 border-2 border-black dark:border-white rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
                 <Search className="w-4 h-4" /> Search
               </button>
               <button onClick={() => handleGrounding('maps')} className="flex items-center gap-2 px-5 py-2.5 border-2 border-brand-secondary rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-brand-secondary hover:text-white transition-all">
                 <MapPin className="w-4 h-4" /> Maps
               </button>
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col gap-6">
            <textarea
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                mode === 'text' ? "Define content scope..." : 
                mode === 'image' ? (sourceAsset ? "Apply mutation..." : "Visualize concept...") :
                mode === 'video' ? "Describe cinematic motion..." :
                mode === 'intelligence' ? (sourceAsset ? "Analyze asset quality..." : "Complex query...") :
                "Grounding probe..."
              }
              className="w-full h-full bg-transparent border-none p-0 text-xl md:text-2xl text-black dark:text-white focus:outline-none focus:ring-0 placeholder:text-brand-border dark:placeholder:text-slate-800 placeholder:font-black resize-none font-bold"
            />
            
            {sourceAsset && (
              <div className="relative w-32 h-32 rounded-[24px] overflow-hidden border-2 border-brand-border group animate-fade-in shadow-lg shrink-0">
                <img src={sourceAsset} className="w-full h-full object-cover" alt="Source" />
                <button onClick={() => setSourceAsset(null)} className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Trash2 className="w-5 h-5 text-white" />
                </button>
              </div>
            )}
        </div>

        <div className="mt-8">
            {error && (
              <div className="mb-6 p-6 bg-rose-500/10 border border-rose-500/20 rounded-2xl animate-fade-in">
                <p className="text-rose-600 dark:text-rose-400 text-[10px] font-black uppercase leading-relaxed tracking-widest">{error}</p>
                {showKeyConfig && (
                  <button 
                    onClick={handleOpenKeyConfig}
                    className="mt-4 w-full py-3 bg-rose-600 text-white text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-rose-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Settings className="w-3.5 h-3.5" /> Re-Configure Access
                  </button>
                )}
              </div>
            )}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`w-full py-5 text-[11px] font-black uppercase tracking-[0.4em] rounded-[24px] transition-all disabled:opacity-20 flex items-center justify-center gap-4 active:scale-[0.98] shadow-xl
                ${loading ? 'bg-brand-secondary text-white' : 'bg-black dark:bg-white text-white dark:text-black'}
              `}
            >
              {loading ? loadingMsg : 'Execute Sync'}
              {loading && <div className="w-4 h-4 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin"></div>}
            </button>
        </div>
      </div>

      <div className="bg-brand-light dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-[40px] p-8 md:p-12 flex flex-col h-full relative overflow-hidden group/res">
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] nike-title text-[12rem] pointer-events-none select-none group-hover/res:opacity-[0.04] transition-opacity">
          {mode.toUpperCase()}
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col relative z-10">
            {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-[4px] border-brand-border dark:border-slate-800 border-t-black dark:border-t-white rounded-full animate-spin" />
                    <p className="mt-8 text-[10px] font-black uppercase tracking-[0.5em] text-brand-secondary animate-pulse">{loadingMsg}</p>
                </div>
            ) : mode === 'image' && resultImage ? (
                <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
                    <img src={resultImage} alt="Result" className="max-h-[500px] w-auto rounded-[32px] shadow-2xl border-2 border-white dark:border-black" />
                    <button 
                      onClick={() => { const link = document.createElement('a'); link.href = resultImage || ''; link.download = `smith-${Date.now()}.png`; link.click(); }}
                      className="mt-10 px-8 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg"
                    >
                      Export Mastering
                    </button>
                </div>
            ) : mode === 'video' && resultVideo ? (
                <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
                    <video src={resultVideo} controls autoPlay className="w-full rounded-[32px] shadow-2xl bg-black" />
                </div>
            ) : resultText ? (
                <div className="prose prose-invert max-w-none animate-fade-in">
                    <div className="text-black dark:text-slate-300 font-bold leading-relaxed text-lg whitespace-pre-wrap">{resultText}</div>
                    {resultSources.length > 0 && (
                      <div className="mt-10 pt-8 border-t border-brand-border dark:border-slate-800">
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-secondary mb-4">Sources</p>
                        <div className="grid grid-cols-1 gap-3">
                          {resultSources.map((s, i) => (
                            <a key={i} href={s.web?.uri || s.maps?.uri} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white dark:bg-black rounded-2xl border border-brand-border dark:border-slate-800 hover:border-black dark:hover:border-white transition-all group/source text-[9px] font-bold uppercase tracking-widest">
                              {s.web?.title || s.maps?.title || 'External Intelligence'}
                              <Check className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center opacity-10">
                  <Sparkles className="w-24 h-24 text-black dark:text-white" />
                  <div className="mt-6 text-brand-secondary font-black text-[10px] uppercase tracking-[0.8em] translate-x-[0.4em]">System Ready</div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AIContentGenerator;
