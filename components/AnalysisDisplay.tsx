
import React from 'react';
import { AnalysisResult } from '../types';

interface Props {
  data: AnalysisResult;
  onContinue: () => void;
  onReset: () => void;
  isLoading?: boolean;
}

const AnalysisDisplay: React.FC<Props> = ({ data, onContinue, onReset, isLoading }) => {
  const isWorthy = data.status === 'LAYAK PRODUKSI';

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative">
        {/* Anti-Penjilat Badge */}
        <div className="absolute top-4 right-4 rotate-12 z-10 opacity-20 pointer-events-none">
          <div className="border-4 border-red-500 px-4 py-1 text-red-500 font-black text-2xl uppercase tracking-tighter">
            No Fluff Analysis
          </div>
        </div>

        {/* Status Header - Visual Merah Pekat Jika Tidak Layak */}
        <div className={`p-8 border-b border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 ${isWorthy ? 'bg-green-500/10' : 'bg-red-600'}`}>
          <div className="text-center md:text-left">
            <span className={`text-xs font-black uppercase tracking-[0.3em] mb-1 block italic ${isWorthy ? 'text-white/50' : 'text-white/70'}`}>Market Reality Check</span>
            <h2 className={`text-5xl md:text-6xl font-cinematic tracking-wider leading-none ${isWorthy ? 'text-green-400' : 'text-white font-black drop-shadow-lg'}`}>
              {data.status}
            </h2>
          </div>
          <div className="text-center md:text-right">
            <span className={`text-xs font-black uppercase tracking-widest mb-1 block ${isWorthy ? 'text-white/50' : 'text-white/70'}`}>Subject Keyword</span>
            <h3 className={`text-2xl font-black uppercase tracking-tight ${isWorthy ? 'text-white' : 'text-black bg-white/90 px-3 py-1 rounded'}`}>
              {data.keyword}
            </h3>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <section>
              <h4 className="text-sm font-black uppercase text-red-600 mb-2 tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                Demand & Traffic
              </h4>
              <p className="text-white text-lg font-black">Potensi: <span className={`${data.demandPotential === 'Tinggi' ? 'text-green-400' : 'text-red-500'}`}>{data.demandPotential}</span></p>
              <p className="text-white/60 text-sm italic mb-2 font-bold">Tipe Market: {data.demandType}</p>
              <p className="text-white/80 leading-relaxed text-sm bg-white/5 p-3 rounded border border-white/5 font-medium">{data.marketInsight}</p>
            </section>

            <section>
              <h4 className="text-sm font-black uppercase text-red-600 mb-2 tracking-wider">Buyer Intent</h4>
              <p className="text-white/90 text-sm font-black mb-1 underline decoration-red-600/30">Target: {data.targetBuyer}</p>
              <p className="text-white/80 leading-relaxed text-sm font-medium">Use Case: {data.useCase}</p>
            </section>

            <section>
              <h4 className="text-sm font-black uppercase text-red-600 mb-2 tracking-wider">Format Teknis</h4>
              <p className="text-white/90 text-sm font-black mb-1">{data.recommendedFormat}</p>
              <p className="text-white/80 leading-relaxed text-sm italic font-bold">{data.formatReason}</p>
            </section>
          </div>

          <div className="space-y-6">
            <section>
              <h4 className="text-sm font-black uppercase text-red-600 mb-2 tracking-wider">Pasar & Persaingan</h4>
              <p className={`text-sm font-black mb-1 ${data.competitionLevel.includes('Tinggi') ? 'text-red-600' : 'text-green-400'}`}>
                Level: {data.competitionLevel}
              </p>
              <p className="text-white/90 leading-relaxed text-sm bg-red-600/10 p-3 rounded border border-red-600/20 italic font-black">"{data.competitionNotes}"</p>
            </section>

            {/* Solusi Section - Box Saran Perbaikan */}
            <section className="bg-amber-500/10 border border-amber-500/30 p-5 rounded-xl shadow-inner">
              <h4 className="text-sm font-black uppercase text-amber-500 mb-2 tracking-wider flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 14.243a1 1 0 011.414 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707zM15.657 14.243a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414-1.414l-.707-.707z" /></svg>
                {isWorthy ? 'Optimasi Cuan' : 'SOLUSI AGAR LAYAK'}
              </h4>
              <p className="text-white leading-relaxed text-[13px] font-bold">
                {data.solution}
              </p>
            </section>

            <div className="pt-6 border-t border-white/10">
              <h4 className="text-xs font-black uppercase text-white/40 mb-3 tracking-widest">Kesimpulan Brutal</h4>
              <p className="text-white text-base font-black bg-white/10 p-4 rounded-lg border-l-8 border-red-600 leading-relaxed shadow-lg">
                {data.conclusion}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Action Area - Sesuai Permintaan */}
        <div className="p-6 bg-white/5 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            {isWorthy ? (
              <p className="text-white/70 text-sm italic font-bold uppercase tracking-tighter animate-pulse">
                Analisis Positif. Lanjut ke scripting Hollywood.
              </p>
            ) : (
              <div className="bg-red-600/10 border border-red-600/30 p-4 rounded-xl">
                <p className="text-red-500 text-[11px] font-black italic uppercase tracking-tight leading-snug">
                  Analyst: "Gak layak. Mending cari keyword lain." <br/>
                  <span className="text-white/80 mt-1 block">Kalo tetep keras kepala dan mau coba, monggo generate promptnya.</span>
                </p>
              </div>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto items-center">
            <button
              onClick={onReset}
              className="px-6 py-2 rounded-full text-white/40 hover:text-white hover:bg-white/5 transition-all text-[10px] font-black uppercase tracking-widest border border-transparent hover:border-white/10"
            >
              Cari Lainnya
            </button>
            <button
              onClick={onContinue}
              disabled={isLoading}
              className={`group relative flex-1 sm:flex-none px-12 py-3 rounded-full font-black uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white shadow-red-600/40 hover:-translate-y-0.5 active:scale-95 ${
                isWorthy ? 'animate-pulse ring-4 ring-red-600/20' : 'ring-2 ring-red-600/40'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Proses Script...
                </>
              ) : (
                <>
                  {isWorthy ? 'Generate Prompts' : 'Generate (Force)'}
                  {!isWorthy && (
                    <span className="text-[9px] bg-black/50 px-2 py-0.5 rounded text-white/90 border border-white/20 uppercase">
                      Keras Kepala
                    </span>
                  )}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDisplay;
