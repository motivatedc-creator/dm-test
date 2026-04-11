"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Gauge, Zap, Activity } from "lucide-react";
import { projects } from "@/lib/projects-data";
import type { Callout } from "@/lib/projects-data";

/* ─── Callout Label Component (desktop only) ─── */
function CalloutLabel({
  callout,
  accentColor,
  index,
}: {
  callout: Callout;
  accentColor: string;
  index: number;
}) {
  const isLeft = callout.side === "left";
  const lineLength = 60;

  return (
    <motion.div
      className="absolute z-20 pointer-events-none hidden sm:block"
      style={{ left: `${callout.x}%`, top: `${callout.y}%` }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8 + index * 0.15, duration: 0.5, ease: "easeOut" }}
    >
      {/* Dot */}
      <motion.div
        className="absolute w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{
          background: accentColor,
          boxShadow: `0 0 12px 3px ${accentColor}60`,
        }}
        animate={{
          boxShadow: [
            `0 0 12px 3px ${accentColor}60`,
            `0 0 20px 6px ${accentColor}40`,
            `0 0 12px 3px ${accentColor}60`,
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Line */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 h-[1px]"
        style={{
          width: `${lineLength}px`,
          background: `linear-gradient(${isLeft ? "to left" : "to right"}, ${accentColor}80, ${accentColor}20)`,
          [isLeft ? "right" : "left"]: "6px",
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1 + index * 0.15, duration: 0.4 }}
      />

      {/* Label card */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap"
        style={{ [isLeft ? "right" : "left"]: `${lineLength + 12}px` }}
        initial={{ opacity: 0, x: isLeft ? 20 : -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2 + index * 0.15, duration: 0.4 }}
      >
        <div
          className="px-4 py-2.5 rounded-xl backdrop-blur-lg border pointer-events-auto shadow-lg"
          style={{ background: `rgba(0,0,0,0.55)`, borderColor: `${accentColor}40` }}
        >
          <p className="text-[13px] font-bold uppercase tracking-[0.15em]" style={{ color: accentColor }}>
            {callout.label}
          </p>
          <p className="text-[12px] text-zinc-300 mt-0.5 max-w-[220px] whitespace-normal leading-snug">
            {callout.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Main Detail Page ─── */
export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const project = projects.find((p) => p.slug === params.slug);
  const projectIndex = project ? projects.indexOf(project) : -1;

  useEffect(() => {
    if (!project) router.push("/projects");
  }, [project, router]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalHeight > 0) setLoaded(true);
  }, [project]);

  if (!project) return null;

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">

      {/* ─── Background Environment ─── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/60 via-black to-black" />
        <div
          className="absolute top-0 left-0 right-0 h-[45%]"
          style={{
            background: `repeating-linear-gradient(90deg,transparent,transparent 18%,rgba(255,255,255,0.02) 18%,rgba(255,255,255,0.02) 18.3%,transparent 18.3%)`,
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-6 flex justify-around px-[10%]">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="w-16 h-3 rounded-b-full"
              style={{ background: `linear-gradient(to bottom, ${project.accentColor}50, transparent)`, boxShadow: `0 8px 40px 8px ${project.accentColor}15` }}
            />
          ))}
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[60%]"
          style={{ background: `conic-gradient(from 180deg at 50% 0%, transparent 25%, ${project.accentColor}04 40%, ${project.accentColor}08 50%, ${project.accentColor}04 60%, transparent 75%)` }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-zinc-900/40 to-transparent" />
      </div>

      {/* ─── Back Button ─── */}
      <motion.div className="fixed top-24 left-6 sm:left-10 z-50" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
        <button
          onClick={() => router.push(`/projects?p=${projectIndex}`)}
          className="flex items-center gap-3 px-5 py-3 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-md hover:bg-zinc-800 hover:border-zinc-600 transition-all group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-semibold tracking-wider hidden sm:inline">ALL PROJECTS</span>
        </button>
      </motion.div>

      {/* ─── Main Content ─── */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center pt-20 pb-8 px-4">

        {/* Car image container */}
        <div className="relative w-full max-w-6xl mx-auto">

          {/* Platform glow — desktop only */}
          <div className="absolute bottom-[2%] left-1/2 -translate-x-1/2 w-[85%] max-w-4xl z-0 hidden sm:block">
            <div className="w-full h-[8px] rounded-[100%]"
              style={{ background: `radial-gradient(ellipse at 50% 50%, ${project.accentColor}60, ${project.accentColor}25 40%, transparent 70%)`, boxShadow: `0 0 60px 15px ${project.accentColor}15, 0 0 120px 40px ${project.accentColor}08` }}
            />
            <div className="absolute -top-4 left-[5%] right-[5%] h-[50px] rounded-[100%] blur-xl" style={{ background: `${project.accentColor}06` }} />
            <div className="absolute -bottom-1 left-[-2%] right-[-2%] h-[4px] rounded-[100%]"
              style={{ background: `linear-gradient(to right, transparent 5%, ${project.accentColor}15 30%, ${project.accentColor}20 50%, ${project.accentColor}15 70%, transparent 95%)` }}
            />
          </div>

          {/* Car image */}
          <motion.div
            className="relative z-10 w-full"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 0.9, y: loaded ? 0 : 40 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              ref={imgRef}
              src={project.explodedImageUrl}
              alt={`${project.car} — Exploded view`}
              className="w-full h-auto object-contain sm:max-h-[65vh]"
              draggable={false}
              onLoad={() => setLoaded(true)}
            />

            {/* Desktop callout labels */}
            {loaded && project.callouts.map((callout, i) => (
              <CalloutLabel key={i} callout={callout} accentColor={project.accentColor} index={i} />
            ))}
          </motion.div>
        </div>

        {/* ─── Mobile callouts grid ─── */}
        {loaded && (
          <motion.div
            className="sm:hidden w-full max-w-lg mx-auto mt-4 grid grid-cols-2 gap-2 px-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            {project.callouts.map((callout, i) => (
              <div
                key={i}
                className="flex flex-col gap-1.5 rounded-xl border bg-zinc-900/70 backdrop-blur-md px-3 py-3"
                style={{ borderColor: `${project.accentColor}40` }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0 animate-pulse" style={{ backgroundColor: project.accentColor }} />
                  <p className="text-[10px] font-bold uppercase tracking-wider leading-tight" style={{ color: project.accentColor }}>
                    {callout.label}
                  </p>
                </div>
                <p className="text-[10px] text-zinc-400 leading-snug pl-4">{callout.description}</p>
              </div>
            ))}
          </motion.div>
        )}

        {/* ─── Bottom Info Bar ─── */}
        <motion.div
          className="w-full max-w-6xl mx-auto mt-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="text-center mb-6">
            <motion.p className="font-mono text-xs tracking-[0.3em] mb-3" style={{ color: project.accentColor }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
              COMPREHENSIVE INSPECTION & BUILD
            </motion.p>
            <motion.h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
              {project.title}
            </motion.h1>
            <motion.p className="text-zinc-400 text-lg mt-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
              {project.car} — {project.subtitle}
            </motion.p>
          </div>

          {/* Spec cards */}
          <motion.div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-6" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
            {[
              { icon: <Gauge className="w-4 h-4 mx-auto mb-2" style={{ color: project.accentColor }} />, label: "Power", value: project.specs.horsepower },
              { icon: <Zap className="w-4 h-4 mx-auto mb-2" style={{ color: project.accentColor }} />, label: "Engine", value: project.specs.engine },
              { icon: <Activity className="w-4 h-4 mx-auto mb-2" style={{ color: project.accentColor }} />, label: "0-60", value: project.specs.acceleration },
            ].map((spec, i) => (
              <div key={i} className="p-4 rounded-2xl border bg-zinc-900/40 backdrop-blur-sm text-center" style={{ borderColor: `${project.accentColor}20` }}>
                {spec.icon}
                <span className="text-zinc-500 text-[9px] uppercase tracking-[0.15em] font-semibold block mb-1">{spec.label}</span>
                <p className="font-bold text-sm sm:text-base text-white">{spec.value}</p>
              </div>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p className="text-zinc-500 text-sm text-center max-w-2xl mx-auto leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            {project.description}
          </motion.p>

          {/* Mod badges */}
          <motion.div className="flex flex-wrap justify-center gap-2 mt-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }}>
            {project.specs.mods.map((mod, i) => (
              <span key={i} className="px-3 py-1.5 text-xs rounded-full border"
                style={{ background: `${project.accentColor}10`, borderColor: `${project.accentColor}25`, color: `${project.accentColor}cc` }}>
                {mod}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
