"use client";

import React, { useState, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Gauge,
  Zap,
  Activity,
  Wrench,
} from "lucide-react";
import { projects } from "@/lib/projects-data";
import { InteractiveProjectCar } from "@/components/ui/interactive-project-car";

/* ─── Animation Variants ─── */
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 600 : -600,
    opacity: 0,
    scale: 0.92,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 600 : -600,
    opacity: 0,
    scale: 0.92,
  }),
};

const staggerContainer = {
  center: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const staggerItem = {
  enter: { opacity: 0, y: 20 },
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

/* ─── Component ─── */
function ProjectsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPage = parseInt(searchParams.get("p") || "0", 10);
  const [[page, direction], setPage] = useState([initialPage, 0]);

  const projectIndex =
    ((page % projects.length) + projects.length) % projects.length;
  const activeProject = projects[projectIndex];

  const paginate = useCallback(
    (newDirection: number) => {
      setPage([page + newDirection, newDirection]);
    },
    [page]
  );

  const handleCarClick = () => {
    router.push(`/projects/${activeProject.slug}`);
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col lg:flex-row overflow-hidden relative select-none">
      {/* ─── LEFT PANEL: Info ─── */}
      <div className="w-full lg:w-[42%] flex flex-col justify-center px-8 sm:px-12 xl:px-20 pt-28 pb-12 lg:py-0 z-10 relative order-2 lg:order-1">
        {/* Ambient glow */}
        <div
          className="absolute top-1/2 left-0 w-[600px] h-[600px] rounded-full blur-[180px] -translate-y-1/2 -translate-x-1/4 pointer-events-none opacity-20"
          style={{ background: activeProject.accentColor }}
        />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            variants={staggerContainer}
            initial="enter"
            animate="center"
            exit="exit"
            className="flex flex-col gap-6 relative z-10"
          >
            {/* Project number */}
            <motion.p
              variants={staggerItem}
              className="font-mono tracking-[0.25em] text-xs sm:text-sm"
              style={{ color: activeProject.accentColor }}
            >
              PROJECT {activeProject.id.toString().padStart(2, "0")} /{" "}
              {projects.length.toString().padStart(2, "0")}
            </motion.p>

            {/* Title */}
            <motion.div variants={staggerItem}>
              <h1 className="text-4xl sm:text-5xl xl:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-2">
                {activeProject.title}
              </h1>
              <h2 className="text-lg sm:text-xl xl:text-2xl text-zinc-400 font-light tracking-wide">
                {activeProject.car}
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={staggerItem}
              className="text-zinc-400 leading-relaxed text-sm sm:text-base max-w-lg"
            >
              {activeProject.description}
            </motion.p>

            {/* Spec Cards */}
            <motion.div
              variants={staggerItem}
              className="pt-6 border-t border-zinc-800/60 grid gap-4 max-w-lg"
            >
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-zinc-900/60 backdrop-blur-sm p-4 rounded-2xl border border-zinc-800/40 group hover:border-opacity-50 transition-colors">
                  <Gauge
                    className="w-4 h-4 mb-2"
                    style={{ color: activeProject.accentColor }}
                  />
                  <span className="text-zinc-500 text-[10px] uppercase tracking-[0.15em] font-semibold block mb-1">
                    Power
                  </span>
                  <p className="font-bold text-base sm:text-lg text-white">
                    {activeProject.specs.horsepower}
                  </p>
                </div>
                <div className="bg-zinc-900/60 backdrop-blur-sm p-4 rounded-2xl border border-zinc-800/40 group hover:border-opacity-50 transition-colors">
                  <Zap
                    className="w-4 h-4 mb-2"
                    style={{ color: activeProject.accentColor }}
                  />
                  <span className="text-zinc-500 text-[10px] uppercase tracking-[0.15em] font-semibold block mb-1">
                    Engine
                  </span>
                  <p className="font-bold text-base sm:text-lg text-white">
                    {activeProject.specs.engine}
                  </p>
                </div>
                <div className="bg-zinc-900/60 backdrop-blur-sm p-4 rounded-2xl border border-zinc-800/40 group hover:border-opacity-50 transition-colors">
                  <Activity
                    className="w-4 h-4 mb-2"
                    style={{ color: activeProject.accentColor }}
                  />
                  <span className="text-zinc-500 text-[10px] uppercase tracking-[0.15em] font-semibold block mb-1">
                    0-60
                  </span>
                  <p className="font-bold text-base sm:text-lg text-white">
                    {activeProject.specs.acceleration}
                  </p>
                </div>
              </div>

              {/* Mod badges */}
              <div>
                <span className="text-zinc-500 text-[10px] uppercase tracking-[0.15em] font-semibold block mb-3">
                  Key Modifications
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeProject.specs.mods.map((mod, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full border"
                      style={{
                        background: `${activeProject.accentColor}10`,
                        borderColor: `${activeProject.accentColor}25`,
                        color: `${activeProject.accentColor}cc`,
                      }}
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Click hint */}
            <motion.p
              variants={staggerItem}
              className="text-zinc-600 text-xs font-mono tracking-wider flex items-center gap-2 mt-2"
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: activeProject.accentColor }}
              />
              Click the car to explore the build
            </motion.p>
          </motion.div>
        </AnimatePresence>

        {/* ─── Controls ─── */}
        <div className="flex items-center gap-6 mt-10 relative z-20">
          <div className="flex gap-2">
            <button
              className="w-12 h-12 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 rounded-full transition-all text-white flex items-center justify-center hover:scale-110 active:scale-95"
              onClick={() => paginate(-1)}
              aria-label="Previous project"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className="w-12 h-12 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 rounded-full transition-all text-white flex items-center justify-center hover:scale-110 active:scale-95"
              onClick={() => paginate(1)}
              aria-label="Next project"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Progress dots */}
          <div className="flex gap-2 items-center">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  const diff = i - projectIndex;
                  if (diff !== 0)
                    setPage([page + diff, diff > 0 ? 1 : -1]);
                }}
                className="group p-1"
                aria-label={`Go to project ${i + 1}`}
              >
                <div
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === projectIndex ? "2rem" : "0.5rem",
                    background:
                      i === projectIndex
                        ? activeProject.accentColor
                        : "#3f3f46",
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── RIGHT PANEL: Stage ─── */}
      <div className="w-full lg:w-[58%] h-[45vh] sm:h-[55vh] lg:h-screen relative flex items-center justify-center overflow-hidden order-1 lg:order-2">
        {/* Stage Lighting */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Subtle grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_40%,transparent_100%)]" />

          {/* Top spotlight cone */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-[35%]"
            style={{
              background: `linear-gradient(to bottom, ${activeProject.accentColor}30, transparent)`,
            }}
          />
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[50%] h-[40%]"
            style={{
              background: `conic-gradient(from 180deg at 50% 0%, transparent 30%, ${activeProject.accentColor}06 45%, ${activeProject.accentColor}10 50%, ${activeProject.accentColor}06 55%, transparent 70%)`,
            }}
          />

          {/* Main spotlight glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vh] lg:w-[40vw] lg:h-[40vh] rounded-full bg-zinc-700/15 blur-[100px]" />

          {/* Accent breathing glow */}
          <motion.div
            className="absolute top-[30%] right-[10%] w-[300px] h-[300px] rounded-full blur-[120px] opacity-10"
            style={{ background: activeProject.accentColor }}
            animate={{ opacity: [0.05, 0.15, 0.05] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* ─── DISPLAY PLATFORM ─── */}
          <div className="absolute bottom-0 w-full h-[50%]">
            {/* Platform surface - main ellipse */}
            <div
              className="absolute bottom-[12%] lg:bottom-[16%] left-1/2 -translate-x-1/2 w-[85%] max-w-[700px] h-[6px] rounded-[100%]"
              style={{
                background: `linear-gradient(to right, transparent, ${activeProject.accentColor}50, transparent)`,
                boxShadow: `0 0 40px 8px ${activeProject.accentColor}15`,
              }}
            />

            {/* Platform rim */}
            <div
              className="absolute bottom-[10%] lg:bottom-[14%] left-1/2 -translate-x-1/2 w-[90%] max-w-[750px] h-[2px] rounded-[100%]"
              style={{
                background: `linear-gradient(to right, transparent 5%, ${activeProject.accentColor}20 30%, ${activeProject.accentColor}35 50%, ${activeProject.accentColor}20 70%, transparent 95%)`,
              }}
            />

            {/* Platform inner surface glow */}
            <div
              className="absolute bottom-[8%] lg:bottom-[12%] left-1/2 -translate-x-1/2 w-[75%] max-w-[600px] h-[60px] rounded-[100%] blur-xl"
              style={{ background: `${activeProject.accentColor}08` }}
            />

            {/* Reflection pool */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] max-w-[680px] h-[35%] rounded-t-[100%]"
              style={{
                background: `linear-gradient(to top, transparent 20%, ${activeProject.accentColor}04 60%, ${activeProject.accentColor}08 100%)`,
              }}
            />

            {/* Side accent lines */}
            <div
              className="absolute bottom-[11%] lg:bottom-[15%] left-[8%] w-[20%] h-[1px]"
              style={{
                background: `linear-gradient(to right, transparent, ${activeProject.accentColor}15)`,
              }}
            />
            <div
              className="absolute bottom-[11%] lg:bottom-[15%] right-[8%] w-[20%] h-[1px]"
              style={{
                background: `linear-gradient(to left, transparent, ${activeProject.accentColor}15)`,
              }}
            />

            {/* Floor gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
          </div>
        </div>

        {/* Car Image Carousel */}
        <div className="relative w-full h-full flex items-center justify-center z-10 pt-16 lg:pt-0">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 200, damping: 30 },
                opacity: { duration: 0.3 },
                scale: { duration: 0.4 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.7}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = Math.abs(offset.x) * velocity.x;
                if (swipe < -8000 || offset.x < -80) {
                  paginate(1);
                } else if (swipe > 8000 || offset.x > 80) {
                  paginate(-1);
                }
              }}
              className="absolute w-full h-full flex items-center justify-center cursor-pointer"
              onClick={handleCarClick}
            >
              <InteractiveProjectCar project={activeProject} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Vertical project number watermark */}
        <div className="absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-0 pointer-events-none hidden sm:block">
          <AnimatePresence mode="wait">
            <motion.span
              key={projectIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.04, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-[12rem] lg:text-[16rem] font-black text-white leading-none"
              style={{ writingMode: "vertical-lr" }}
            >
              {activeProject.id.toString().padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <ProjectsContent />
    </Suspense>
  );
}
