
import React, { useState } from 'react';
import { VideoPrompt } from '../types';

interface Props {
  prompts: VideoPrompt[];
  keyword: string;
  onReset: () => void;
}

const PromptDisplay: React.FC<Props> = ({ prompts, keyword, onReset }) => {
  const [copied, setCopied] = useState(false);

  const yamlString = prompts.map(p => {
    return `- subject: "${p.subject}"\n  movement: "${p.movement}"\n  environment: "${p.environment}"\n  lighting: "${p.lighting}"\n  camera_angle: "${p.camera_angle}"\n  camera_movement: "${p.camera_movement}"\n  style: "${p.style}"`;
  }).join('\n\n');

  const copyToClipboard = () => {
    navigator.clipboard.writeText(yamlString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in zoom-in-95 duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center gap-4">
        <div>
          <h2 className="text-4xl font-cinematic tracking-wider text-amber-500 leading-none">Hollywood Scripting</h2>
          <p className="text-white/50 text-sm mt-1 uppercase tracking-widest font-bold">50 PROMPTS FOR: {keyword}</p>
        </div>
        <div className="flex gap-3">
           <button
            onClick={copyToClipboard}
            className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-widest transition-all text-xs flex items-center gap-2"
          >
            {copied ? 'COPIED!' : 'COPY YAML'}
          </button>
          <button
            onClick={onReset}
            className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-white/70 font-bold uppercase tracking-widest transition-all text-xs"
          >
            NEW ANALYSIS
          </button>
        </div>
      </div>

      <div className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative">
        <div className="bg-white/5 p-3 flex justify-between items-center px-6">
          <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">google-flow-optimized.yaml</span>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/30"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/30"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/30"></div>
          </div>
        </div>
        <pre className="p-8 text-sm font-mono text-amber-100/80 leading-relaxed overflow-x-auto h-[600px] scrollbar-thin scrollbar-thumb-white/10">
          {yamlString}
        </pre>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
        {prompts.slice(0, 6).map((p, idx) => (
          <div key={idx} className="bg-white/5 p-5 rounded-xl border border-white/5 hover:border-amber-500/30 transition-all group">
            <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mb-2 block">Shot {idx + 1}</span>
            <p className="text-white font-medium text-sm line-clamp-3 mb-2 leading-relaxed">{p.subject} {p.movement} in {p.environment}.</p>
            <div className="flex flex-wrap gap-2">
              <span className="text-[9px] bg-white/10 px-2 py-0.5 rounded text-white/60 uppercase">{p.camera_angle}</span>
              <span className="text-[9px] bg-white/10 px-2 py-0.5 rounded text-white/60 uppercase">{p.style}</span>
            </div>
          </div>
        ))}
        <div className="bg-white/5 p-5 rounded-xl border border-white/5 border-dashed flex items-center justify-center text-white/30 text-xs uppercase tracking-widest font-bold">
          + 44 More Prompts in YAML
        </div>
      </div>
    </div>
  );
};

export default PromptDisplay;
