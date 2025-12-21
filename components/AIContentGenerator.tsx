import React, { useState, useRef } from 'react';
import { generateStudioContent, generateStudioImage, editStudioImage } from '../services/geminiService';
import { Sparkles, Camera, Upload, Trash2, X } from './Icons';

const AIContentGenerator: React.FC = () => {
  const [mode, setMode] = useState<'text' | 'image'>('text');
  const [prompt, setPrompt] = useState('');
  const [textType, setTextType] = useState<'blog' | 'caption' | 'email'>('caption');
  
  const [textResult, setTextResult] = useState('');
  const [imageResult, setImageResult] = useState<string | null>(null);
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSourceImage(reader.result as string);
        setImageResult(null); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() && !sourceImage) {
        setError('INPUT REQUIRED');
        return;
    }
    setLoading(true);
    setError(null);
    try {
      if (mode === 'text') {
          const content = await generateStudioContent(prompt, textType);
          setTextResult(content);
      } else {
          if (sourceImage) {
            const edited = await editStudioImage(sourceImage, prompt || "Enhance visual quality");
            setImageResult(edited);
          } else {
            const image = await generateStudioImage(prompt);
            setImageResult(image);
          }
      }
    } catch (err) {
      setError("SYNC ERROR. REFRESH SESSION.");
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => {
    setTextResult('');
    setImageResult(null);
    setSourceImage(null);
    setPrompt('');
    setError(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:h-[calc(100vh-220px)] animate-fade-in-up">
      {/* Input Module */}
      <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-3xl p-10 flex flex-col h-full transition-all">
        <div className="mb-10 flex justify-between items-start">
            <div>
              <h2 className="text-3xl nike-title text-black dark:text-white">Studio AI</h2>
              <p className="text-brand-secondary text-[11px] mt-1 font-black uppercase tracking-widest">Digital Content Engine</p>
            </div>
            {(textResult || imageResult || sourceImage || prompt) && (
              <button onClick={clearResults} className="p-3 hover:bg-brand-light dark:hover:bg-black rounded-full transition-all text-brand-secondary">
                <X className="w-5 h-5" />
              </button>
            )}
        </div>

        {/* Console Mode Selection */}
        <div className="flex gap-10 mb-10 border-b border-brand-border dark:border-slate-800">
            <button 
                onClick={() => { setMode('text'); setError(null); }}
                className={`text-[11px] font-black uppercase tracking-widest pb-4 transition-all relative ${mode === 'text' ? 'text-black dark:text-white' : 'text-brand-secondary opacity-40 hover:opacity-100'}`}
            >
                Copywriter
                {mode === 'text' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black dark:bg-white" />}
            </button>
            <button 
                onClick={() => { setMode('image'); setError(null); }}
                className={`text-[11px] font-black uppercase tracking-widest pb-4 transition-all relative ${mode === 'image' ? 'text-black dark:text-white' : 'text-brand-secondary opacity-40 hover:opacity-100'}`}
            >
                Visualizer
                {mode === 'image' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black dark:bg-white" />}
            </button>
        </div>

        {mode === 'text' ? (
          <div className="flex flex-wrap gap-2 mb-8">
            {(['caption', 'blog', 'email'] as const).map((t) => (
                <button
                key={t}
                onClick={() => setTextType(t)}
                className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border transition-all ${
                    textType === t 
                    ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' 
                    : 'text-brand-secondary border-brand-border dark:border-slate-800 hover:border-brand-secondary'
                }`}
                >
                {t}
                </button>
            ))}
          </div>
        ) : (
          <div className="mb-10">
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              className="hidden" 
              accept="image/*"
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-4 px-8 py-4 bg-brand-light dark:bg-black border border-brand-border dark:border-slate-800 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all w-full md:w-auto"
            >
              <Upload className="w-4 h-4" />
              {sourceImage ? 'Replace Master' : 'Upload Asset'}
            </button>
          </div>
        )}

        <div className="flex-1 flex flex-col gap-6">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={mode === 'text' ? "Enter content guidelines..." : (sourceImage ? "Request modification... (e.g. 'Add cinematic lighting')" : "Define visual concept...")}
              className="w-full h-full bg-transparent border-none p-0 text-xl text-black dark:text-white focus:outline-none focus:ring-0 placeholder:text-brand-border dark:placeholder:text-slate-800 placeholder:font-black resize-none font-bold"
            />
            
            {sourceImage && mode === 'image' && (
              <div className="relative w-32 h-32 rounded-3xl overflow-hidden border border-brand-border group animate-fade-in">
                <img src={sourceImage} className="w-full h-full object-cover" alt="Source" />
                <button 
                  onClick={() => setSourceImage(null)}
                  className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-6 h-6 text-white" />
                </button>
              </div>
            )}
        </div>

        <div className="mt-10">
            {error && <p className="text-rose-600 text-[10px] font-black uppercase mb-4 tracking-widest">{error}</p>}
            <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-5 bg-black dark:bg-white text-white dark:text-black text-[11px] font-black uppercase tracking-[0.3em] rounded-full hover:opacity-90 transition-all disabled:opacity-20 flex items-center justify-center gap-4 active:scale-[0.98]"
            >
            {loading ? 'Processing Pipeline' : (sourceImage && mode === 'image' ? 'Apply Mutation' : 'Initiate Sync')}
            {loading && <div className="w-3 h-3 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin"></div>}
            </button>
        </div>
      </div>

      {/* Result Module */}
      <div className="bg-brand-light dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-3xl p-10 flex flex-col h-full relative overflow-hidden">
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
            {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-[3px] border-brand-border dark:border-slate-800 border-t-black dark:border-t-white rounded-full animate-spin" />
                    <p className="mt-8 text-[11px] font-black uppercase tracking-[0.4em] text-brand-secondary animate-pulse">Encoding Vectors</p>
                </div>
            ) : mode === 'text' ? (
                textResult ? (
                    <div className="prose prose-sm max-w-none animate-fade-in">
                        <div className="text-black dark:text-slate-300 font-bold leading-relaxed text-lg whitespace-pre-wrap">{textResult}</div>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center opacity-10">
                      <Sparkles className="w-24 h-24 text-black dark:text-white" />
                      <div className="mt-6 text-brand-secondary font-black text-[11px] uppercase tracking-[0.4em]">Ready for Input</div>
                    </div>
                )
            ) : (
                imageResult ? (
                    <div className="flex-1 flex flex-col items-center justify-center animate-fade-in p-4">
                        <div className="relative group">
                          <img src={imageResult} alt="Result" className="max-h-[500px] w-auto rounded-3xl shadow-2xl border border-brand-border dark:border-slate-800" />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded-3xl pointer-events-none" />
                        </div>
                        <button 
                          onClick={() => {
                            const link = document.createElement('a');
                            link.href = imageResult || '';
                            link.download = `smith-studio-export-${Date.now()}.png`;
                            link.click();
                          }}
                          className="mt-8 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary hover:text-black dark:hover:text-white transition-colors"
                        >
                          Export High-Res Asset
                        </button>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center opacity-10">
                      <Camera className="w-24 h-24 text-black dark:text-white" />
                      <div className="mt-6 text-brand-secondary font-black text-[11px] uppercase tracking-[0.4em]">Visualizer Idle</div>
                    </div>
                )
            )}
        </div>
      </div>
    </div>
  );
};

export default AIContentGenerator;