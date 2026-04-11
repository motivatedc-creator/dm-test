"use client";

import React from "react";
import { motion } from "framer-motion";
import { Wrench } from "lucide-react";
import type { Project } from "@/lib/projects-data";

interface Props {
  project: Project;
}

export function InteractiveProjectCar({ project }: Props) {
  return (
    <div
      className="relative w-[85%] sm:w-[80%] max-w-4xl mx-auto cursor-pointer group flex items-center justify-center outline-none"
      aria-label={`${project.car} exploded build view`}
      tabIndex={0}
      onMouseDown={(e) => e.preventDefault()}
    >
      {/* Target Container for positioning callouts relative to the image */}
      <div className={`relative w-full ${project.aspectRatio ? `aspect-[${project.aspectRatio}]` : "aspect-video"} transition-transform duration-1000 group-hover:-translate-y-2 group-focus-within:-translate-y-2`}>

        {/* Hover glow */}
        <motion.div
           className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none"
           style={{
             background: `radial-gradient(ellipse at 50% 60%, ${project.accentColor}08, transparent 70%)`,
           }}
        />

        {/* Base Image */}
        <img
          src={project.imageUrl}
          alt={project.car}
          className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)] pointer-events-none transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1)] opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-95 group-focus-within:opacity-0 group-focus-within:scale-95 z-10"
          draggable={false}
        />

        {/* Exploded Image */}
        <img
          src={project.explodedImageUrl}
          alt={`${project.car} exploded`}
          className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)] pointer-events-none transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1)] opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-105 group-focus-within:opacity-100 group-focus-within:scale-105 z-20"
          draggable={false}
        />

        {/* Callouts */}
        <div className="absolute inset-0 z-30 pointer-events-none overflow-visible">
          {project.callouts.map((callout, index) => {
            const isLeft = callout.side === "left";
            return (
              <div
                key={index}
                className={`absolute transition-all duration-700 ease-out flex items-center z-40`}
                style={{
                  top: `${callout.y}%`,
                  left: `${callout.x}%`,
                  opacity: 0,
                  transform: `translate(${isLeft ? '20px' : '-20px'}, -50%)`,
                  transitionDelay: `${100 + index * 150}ms`,
                  flexDirection: isLeft ? "row-reverse" : "row",
                }}
              >
                <style jsx>{`
                  .group:hover .callout-${index},
                  .group:focus-within .callout-${index} {
                    opacity: 1 !important;
                    transform: translate(0, -50%) !important;
                  }
                `}</style>
                
                <div 
                  className={`callout-${index} absolute transition-all duration-700 ease-out flex items-center opacity-0`}
                  style={{
                    transform: `translate(${isLeft ? '20px' : '-20px'}, -50%)`,
                    transitionDelay: `${100 + index * 150}ms`,
                    flexDirection: isLeft ? "row-reverse" : "row",
                    ...(isLeft ? { right: 0 } : { left: 0 })
                  }}
                >
                  <div className={`px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl backdrop-blur-lg border border-white/10 bg-black/60 shadow-xl whitespace-nowrap hidden sm:block ${isLeft ? 'mr-3' : 'ml-3'}`}
                    style={{ borderColor: `${project.accentColor}40` }}
                  >
                    <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.15em] mb-0.5" style={{ color: project.accentColor }}>
                      {callout.label}
                    </p>
                    <p className="text-[9px] sm:text-[10px] text-zinc-300 max-w-[140px] sm:max-w-[200px] whitespace-normal leading-snug">
                      {callout.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center" style={{ flexDirection: isLeft ? "row-reverse" : "row" }}>
                    <div className="w-8 sm:w-16 h-px transition-all duration-700 pointer-events-none" style={{ background: `linear-gradient(${isLeft ? 'to left' : 'to right'}, ${project.accentColor}aa, transparent)` }} />
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shadow-[0_0_10px_currentColor] animate-pulse" style={{ backgroundColor: project.accentColor, color: project.accentColor }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Click indicator */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none z-40">
          <motion.div
            className="px-5 py-2.5 rounded-full border backdrop-blur-md text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-2 mt-40"
            style={{ background: `${project.accentColor}20`, borderColor: `${project.accentColor}40`, color: project.accentColor }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Wrench size={14} />
            View Build
          </motion.div>
        </div>

        {/* Reflection */}
        <div className="absolute top-[100%] left-0 right-0 h-[30%] overflow-hidden opacity-15 pointer-events-none scale-y-[-1]">
          <img src={project.imageUrl} alt="" className="w-full h-full object-contain [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.4),transparent)] transition-all duration-1000 ease-in-out opacity-100 group-hover:opacity-0 group-focus-within:opacity-0" draggable={false} />
        </div>
      </div>
    </div>
  );
}
