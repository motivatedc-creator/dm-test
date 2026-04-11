import React from 'react';
import Image from 'next/image';

interface ProjectObsidianHoverProps {
  imageOne: string;
  imageTwo: string;
}

export function ProjectObsidianHover({
  imageOne = '/projects/porsche-gt3rs.png',
  imageTwo = '/projects/porsche-gt3rs-exploded.png',
}: ProjectObsidianHoverProps) {
  return (
    <div
      className="relative w-full max-w-4xl mx-auto aspect-video cursor-crosshair group flex items-center justify-center transition-transform duration-1000 ease-in-out hover:-translate-y-2 focus-within:-translate-y-2 outline-none"
      aria-label="Porsche GT3 RS exploded build view"
      tabIndex={0}
      onMouseDown={(e) => e.preventDefault()}
    >
      {/* Container Background / Glow */}
      <div className="absolute inset-x-10 bottom-10 h-32 bg-purple-600/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-1000 animate-pulse pointer-events-none" />
      
      {/* Image 1: Default State */}
      <Image
        src={imageOne}
        alt="Porsche 911 GT3 RS"
        fill
        className="object-contain transition-all duration-1000 ease-in-out opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-95 group-focus-within:opacity-0 group-focus-within:scale-95 z-10"
      />

      {/* Image 2: Hover/Exploded State */}
      <Image
        src={imageTwo}
        alt="Project Obsidian Exploded View"
        fill
        className="object-contain transition-all duration-1000 ease-in-out opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-105 group-focus-within:opacity-100 group-focus-within:scale-105 z-20"
      />

      {/* Floating Labels Overlay */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        
        {/* Label 1 */}
        <div className="absolute top-[20%] left-[20%] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-700 ease-out delay-100 -translate-x-4 group-hover:translate-x-0 group-focus-within:translate-x-0">
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-lg bg-black/80 border border-purple-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.2)]">
              <span className="text-purple-400 text-xs font-bold uppercase tracking-wider block">Suspension</span>
              <span className="text-white/80 text-[10px] uppercase">Track-Tuned Coilovers</span>
            </div>
            <div className="w-12 h-px bg-gradient-to-r from-purple-500/50 to-transparent" />
          </div>
        </div>

        {/* Label 2 */}
        <div className="absolute top-[40%] right-[15%] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-700 ease-out delay-250 translate-x-4 group-hover:translate-x-0 group-focus-within:translate-x-0">
          <div className="flex items-center gap-3 flex-row-reverse">
            <div className="px-3 py-1.5 rounded-lg bg-black/80 border border-purple-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.2)] text-right">
              <span className="text-purple-400 text-xs font-bold uppercase tracking-wider block">Aero Kit</span>
              <span className="text-white/80 text-[10px] uppercase">Full Carbon Fiber</span>
            </div>
            <div className="w-12 h-px bg-gradient-to-l from-purple-500/50 to-transparent" />
          </div>
        </div>

        {/* Label 3 */}
        <div className="absolute bottom-[30%] left-[25%] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-700 ease-out delay-400 -translate-x-4 group-hover:translate-x-0 group-focus-within:translate-x-0">
          <div className="flex items-center gap-3">
             <div className="px-3 py-1.5 rounded-lg bg-black/80 border border-purple-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.2)]">
              <span className="text-purple-400 text-xs font-bold uppercase tracking-wider block">Exhaust</span>
              <span className="text-white/80 text-[10px] uppercase">Custom Titanium</span>
            </div>
            <div className="w-12 h-px bg-gradient-to-r from-purple-500/50 to-transparent" />
          </div>
        </div>

        {/* Label 4 */}
         <div className="absolute top-[60%] right-[25%] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-700 ease-out delay-[550ms] translate-x-4 group-hover:translate-x-0 group-focus-within:translate-x-0">
          <div className="flex items-center gap-3 flex-row-reverse">
             <div className="px-3 py-1.5 rounded-lg bg-black/80 border border-purple-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.2)] text-right">
              <span className="text-purple-400 text-xs font-bold uppercase tracking-wider block">ECU</span>
              <span className="text-white/80 text-[10px] uppercase">Stage 2 Calibration</span>
            </div>
            <div className="w-12 h-px bg-gradient-to-l from-purple-500/50 to-transparent" />
          </div>
        </div>

      </div>
    </div>
  );
}
