import React, { useState } from 'react';
import { generateStudioContent, generateStudioImage } from '../services/geminiService';
import { Sparkles, ArrowUpRight } from './Icons';

const AIContentGenerator: React.FC = () => {
  const [mode, setMode] = useState<'text' | 'image'>('text');
  const [prompt, setPrompt] = useState('');
  const [textType, setTextType] = useState<'blog' | 'caption' | 'email'>('caption');
  
  const [textResult, setTextResult] = useState('');
  const [imageResult, setImageResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
        setError('Please enter a prompt.');
        return;
    }
    if (prompt.trim().length < 5) {
        setError('Prompt is too short. Please provide more detail.');
        return;
    }

    setLoading(true);
    setError(null);
    
    if (mode === 'text') {
        const content = await generateStudioContent(prompt, textType);
        setTextResult(content);
    } else {
        const image = await generateStudioImage(prompt);
        setImageResult(image);
    }
    
    setLoading(false);
  };

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPrompt(e.target.value);
    if (error) setError(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:h-[calc(100vh-140px)] h-auto">
      {/* Input Section */}
      <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-sm p-6 md:p-8 flex flex-col h-[500px] lg:h-full relative overflow-hidden group transition-colors duration-300">
        <div className="absolute top-0 left-0 w-1 h-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
                <Sparkles className="w-5 h-5 text-orange-500" />
                AI STUDIO
            </h2>
            <p className="text-slate-500 text-sm mt-2">Create content and assets for the Smith ecosystem.</p>
        </div>

        {/* Mode Switcher */}
        <div className="flex gap-4 mb-6 border-b border-slate-200 dark:border-slate-800 pb-4 overflow-x-auto">
            <button 
                onClick={() => { setMode('text'); setError(null); }}
                className={`text-sm font-medium pb-2 transition-colors whitespace-nowrap ${mode === 'text' ? 'text-slate-900 dark:text-white border-b border-orange-500' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`}
            >
                Text Generator
            </button>
            <button 
                onClick={() => { setMode('image'); setError(null); }}
                className={`text-sm font-medium pb-2 transition-colors whitespace-nowrap ${mode === 'image' ? 'text-slate-900 dark:text-white border-b border-orange-500' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`}
            >
                Image Generator
            </button>
        </div>

        {mode === 'text' && (
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2 lg:pb-0">
            {(['caption', 'blog', 'email'] as const).map((t) => (
                <button
                key={t}
                onClick={() => setTextType(t)}
                className={`px-3 py-1 rounded-sm text-xs font-medium border transition-all whitespace-nowrap ${
                    textType === t 
                    ? 'bg-orange-600 text-white border-orange-600' 
                    : 'text-slate-500 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
                }`}
                >
                {t.toUpperCase()}
                </button>
            ))}
            </div>
        )}

        <div className="flex-1 relative">
            <textarea
              value={prompt}
              onChange={handlePromptChange}
              placeholder={mode === 'text' 
                ? `Describe the ${textType} content...` 
                : "Describe the image you want to generate (e.g., 'Minimalist concrete architecture with neon lighting')..."}
              className={`w-full h-full bg-transparent border-none p-0 text-lg md:text-xl text-slate-900 dark:text-white focus:outline-none focus:ring-0 placeholder:text-slate-300 dark:placeholder:text-slate-700 resize-none leading-relaxed font-light ${error ? 'text-red-500 placeholder:text-red-300' : ''}`}
            />
             {error && (
                <div className="absolute bottom-0 left-0 right-0 p-2 text-xs text-red-500 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900 rounded-md animate-fade-in-up">
                    {error}
                </div>
            )}
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button
            onClick={handleGenerate}
            disabled={loading}
            className={`px-8 py-3 bg-orange-600 text-white text-sm font-bold tracking-wide uppercase hover:bg-orange-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-orange-500/20 dark:shadow-none w-full sm:w-auto`}
            >
            {loading ? 'PROCESSING...' : 'GENERATE'}
            </button>
        </div>
      </div>

      {/* Output Section */}
      <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-sm p-6 md:p-8 h-[500px] lg:h-full flex flex-col relative transition-colors duration-300">
        <div className="absolute top-4 right-4 text-xs font-mono text-slate-400 dark:text-slate-600 uppercase">
            Output Console
        </div>
        
        <div className="flex-1 overflow-y-auto">
            {loading ? (
                <div className="h-full flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-2 border-slate-200 dark:border-slate-800 border-t-orange-500 rounded-full animate-spin mb-4" />
                    <p className="text-slate-400 dark:text-slate-500 text-xs tracking-widest uppercase">Synthesizing...</p>
                </div>
            ) : mode === 'text' ? (
                textResult ? (
                    <div className="prose prose-slate dark:prose-invert prose-sm max-w-none">
                        <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 font-light leading-7">{textResult}</div>
                    </div>
                ) : (
                    <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-700 text-sm">
                        Waiting for input...
                    </div>
                )
            ) : (
                imageResult ? (
                    <div className="h-full flex items-center justify-center relative group">
                        <img src={imageResult} alt="Generated" className="max-h-full max-w-full rounded shadow-2xl border border-slate-200 dark:border-slate-800" />
                        <a href={imageResult} download="smith-studio-gen.png" className="absolute bottom-4 right-4 bg-black/50 backdrop-blur text-white px-4 py-2 text-xs border border-white/20 hover:bg-white hover:text-black transition-colors opacity-0 group-hover:opacity-100">
                            DOWNLOAD
                        </a>
                    </div>
                ) : (
                    <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-700 text-sm">
                        Waiting for input...
                    </div>
                )
            )}
        </div>
      </div>
    </div>
  );
};

export default AIContentGenerator;