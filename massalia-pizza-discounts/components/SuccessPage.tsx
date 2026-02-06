import React from 'react';

interface SuccessPageProps {
  // phoneNumber is no longer needed for the display, making it optional to maintain compatibility if passed
  phoneNumber?: string; 
  onReset: () => void;
}

export default function SuccessPage({ onReset }: SuccessPageProps) {
  return (
    <div className="w-full max-w-[500px] flex flex-col items-center animate-in fade-in zoom-in duration-500 font-inter">
      <div className="w-full bg-card-dark rounded-xl p-8 md:p-10 shadow-2xl flex flex-col items-center text-center border border-white/5 relative overflow-hidden">
        
        {/* Top Accent - Changed from gold to white */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>

        <div className="mb-6 flex items-center justify-center w-20 h-20 rounded-full border-2 border-brand-green bg-brand-green/10 shadow-[0_0_20px_rgba(13,242,32,0.2)]">
          <span className="material-symbols-outlined text-brand-green text-5xl">check</span>
        </div>
        
        {/* Simplified Headline */}
        <h1 className="text-white text-3xl font-bold mb-8 tracking-tight">Success!</h1>
        
        {/* Code Section - White aesthetics and updated code */}
        <div className="w-full mb-8">
          <div className="relative w-full p-6 bg-black border border-white/30 rounded-xl flex flex-col items-center gap-2 shadow-2xl ring-1 ring-white/10">
            <span className="text-white/60 text-xs font-bold uppercase tracking-[0.25em]">YOUR CODE</span>
            <span className="text-white text-3xl sm:text-4xl font-mono font-bold tracking-widest drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]">MASSALIA26</span>
          </div>
        </div>
        
        {/* Instruction Box (Replaces Order Button) */}
        <div className="w-full p-4 bg-white/5 rounded-lg border border-white/10">
           <p className="text-white text-lg font-medium leading-relaxed">Show this to the counter to get your discount.</p>
        </div>

      </div>

      <div className="mt-8 flex flex-col items-center space-y-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-2 text-white">
          <span className="material-symbols-outlined text-lg">call</span>
          <span className="text-sm font-medium">438-531-5526</span>
        </div>
        <div className="flex items-center gap-2 text-white">
          <span className="material-symbols-outlined text-lg">location_on</span>
          <span className="text-sm font-medium">4175, rue Jean Talon</span>
        </div>
      </div>
    </div>
  );
}