
import React, { useState, useEffect } from 'react';
import { analyzeKeyword, generateHollywoodPrompts } from './services/geminiService';
import { AnalysisResult, VideoPrompt, AppStep } from './types';
import AnalysisDisplay from './components/AnalysisDisplay';
import PromptDisplay from './components/PromptDisplay';

const App: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState<AppStep>('IDLE');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [prompts, setPrompts] = useState<VideoPrompt[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const result = await analyzeKeyword(keyword);
      setAnalysisResult(result);
      setStatus('ANALYSIS');
    } catch (err) {
      console.error(err);
      setError('Gagal menganalisis. Server mungkin sedang lelah melihat keyword buruk.');
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePrompts = async () => {
    if (!analysisResult) return;
    
    setLoading(true);
    setError(null);
    try {
      const results = await generateHollywoodPrompts(analysisResult.keyword);
      setPrompts(results);
      setStatus('PROMPT_GEN');
    } catch (err) {
      console.error(err);
      setError('Sutradara mogok kerja. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStatus('IDLE');
    setKeyword('');
    setAnalysisResult(null);
    setPrompts([]);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-20 selection:bg-red-600/30 font-sans relative">
      {/* Top Visibility Link - Beliin Kopi Aja (FIXED CENTERED & TRULY SCALABLE) */}
      <div className="fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-[100] w-max pointer-events-none">
        <a 
          href="http://lynk.id/jajaylagi/s/nzrgkwrk504x/checkout" 
          target="_blank" 
          rel="noopener noreferrer"
          className="pointer-events-auto flex items-center gap-2 md:gap-4 px-6 py-2.5 md:px-12 md:py-4 rounded-full border-2 border-red-600 bg-[#0a0a0a]/80 hover:bg-red-600 text-white transition-all text-[11px] md:text-[14px] font-black uppercase tracking-[0.25em] shadow-[0_0_50px_rgba(220,38,38,0.7)] backdrop-blur-2xl animate-bounce group ring-4 ring-red-600/10"
        >
          <span className="text-lg md:text-2xl group-hover:rotate-12 transition-transform drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">☕</span>
          <span className="whitespace-nowrap">Beliin kopi aja</span>
        </a>
      </div>

      {/* Header - Adjusted spacing for the centered top button */}
      <header className="pt-36 md:pt-52 pb-12 px-6 text-center overflow-hidden">
        {/* Kotak Warning */}
        <div className="inline-block px-6 py-2 border-2 border-red-500/50 bg-red-500/10 rounded-full text-red-500 text-[10px] md:text-[14px] font-black uppercase tracking-[0.4em] mb-8 shadow-[0_0_30px_rgba(239,68,68,0.3)] animate-pulse">
          Warning: Brutally Honest Stock Analyst Inside
        </div>
        
        <div className="relative inline-block">
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-cinematic tracking-tighter text-white leading-[0.8] mb-4">
            CINEMATIC VISIONARY
          </h1>
        </div>

        <div className="max-w-4xl mx-auto mt-2 space-y-2">
          <p className="text-white/40 text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-black">
            Market & Hollywood Prompts.
          </p>
          <div className="flex justify-center px-4">
            <span className="block text-red-600 font-black text-xs md:text-lg uppercase tracking-widest italic opacity-80 text-center">
              Kami tidak akan memuji ide buruk Anda.
            </span>
          </div>
        </div>
      </header>

      <main className="px-4 md:px-6">
        {/* Step 0: Initial Input */}
        {status === 'IDLE' && (
          <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
            <form onSubmit={handleStartAnalysis} className="relative group">
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Masukkan Keyword..."
                className="w-full bg-[#111] border border-white/5 text-white rounded-xl px-5 py-4 md:px-6 md:py-5 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600/50 transition-all shadow-xl group-hover:bg-[#151515] placeholder:text-white/20"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !keyword.trim()}
                className="absolute right-1.5 top-1.5 bottom-1.5 px-4 md:px-8 rounded-lg bg-red-600 text-white font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-lg shadow-red-600/20"
              >
                {loading ? 'Wait' : 'Check'}
              </button>
            </form>
            <div className="mt-8 flex flex-wrap justify-center gap-2 md:gap-3">
              {['AI Integration', 'Sustainable Architecture', 'Macro Food'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setKeyword(tag)}
                  className="px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/5 bg-white/5 text-white/30 text-[8px] md:text-[9px] hover:text-white hover:border-red-600/50 transition-all font-black uppercase tracking-wider"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Global Loading Overlay */}
        {loading && status !== 'ANALYSIS' && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[110] flex flex-col items-center justify-center text-center p-6">
             <div className="relative w-16 h-16 md:w-20 md:h-20 mb-6">
               <div className="absolute inset-0 border-4 border-red-600/5 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-t-red-600 rounded-full animate-spin"></div>
             </div>
             <p className="text-red-600 text-[10px] md:text-xs uppercase tracking-[0.4em] font-black animate-pulse">
                {status === 'IDLE' ? 'Evaluating demand...' : 'Generating prompts...'}
             </p>
          </div>
        )}

        {error && (
          <div className="max-w-xl mx-auto mt-8 p-6 bg-red-600/10 border-2 border-red-600/30 rounded-xl text-red-500 text-xs text-center font-black uppercase tracking-wider">
            {error}
            <button onClick={handleReset} className="block w-full mt-4 underline font-black text-[10px]">Restart</button>
          </div>
        )}

        {/* Step 1 Display */}
        {status === 'ANALYSIS' && analysisResult && (
          <AnalysisDisplay 
            data={analysisResult} 
            onContinue={handleGeneratePrompts} 
            onReset={handleReset}
            isLoading={loading}
          />
        )}

        {/* Step 2 Display */}
        {status === 'PROMPT_GEN' && prompts.length > 0 && (
          <PromptDisplay 
            prompts={prompts} 
            keyword={analysisResult?.keyword || ''} 
            onReset={handleReset} 
          />
        )}
      </main>

      <footer className="fixed bottom-0 w-full bg-black/90 backdrop-blur-lg border-t border-white/5 py-3 px-6 md:px-8 flex justify-between items-center z-40">
        <div className="text-[8px] md:text-[9px] font-black text-white/20 uppercase tracking-[0.4em]">
          No Bullshit Mode <span className="text-red-600 ml-1">●</span>
        </div>
        <div className="flex gap-4 md:gap-6 items-center">
           <a 
            href="http://lynk.id/jajaylagi/s/nzrgkwrk504x/checkout" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-3 py-1 rounded border border-red-600/30 bg-red-600/5 hover:bg-red-600 hover:text-white transition-all text-[8px] md:text-[9px] text-red-600 font-black uppercase tracking-widest shadow-[0_0_15px_rgba(220,38,38,0.1)]"
           >
             <span className="text-xs md:text-sm">☕</span>
             Beliin kopi aja
           </a>
           <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-[8px] md:text-[9px] text-white/40 font-black uppercase tracking-widest hover:text-red-600 transition-colors">
             Billing
           </a>
        </div>
      </footer>
    </div>
  );
};

export default App;
