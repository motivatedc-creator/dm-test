"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PixelRocketHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* stars */}
      <div className="absolute inset-0">
        {[...Array(170)].map((_, i) => {
          const size = Math.random() > 0.9 ? 4 : Math.random() > 0.7 ? 3 : 2;

          return (
            <motion.span
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: size,
                height: size,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                boxShadow:
                  size > 2
                    ? "0 0 10px rgba(255,255,255,0.9)"
                    : "0 0 6px rgba(255,255,255,0.45)",
              }}
              animate={{ opacity: [0.25, 1, 0.25] }}
              transition={{
                duration: 1.8 + Math.random() * 2.4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: Math.random() * 2,
              }}
            />
          );
        })}
      </div>

      {/* top-left logo */}
      <div className="absolute left-6 top-28 z-20 flex items-center gap-2">
        <span className="text-xl">🏎️💨</span>
        <span
          className="text-white"
          style={{
            fontFamily: '"Press Start 2P", monospace',
            fontSize: "14px",
            letterSpacing: "1px",
            textShadow: "3px 3px 0px rgba(168,85,247,0.9)",
          }}
        >
          DUSTED!
        </span>
      </div>

      {/* center content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-white"
          style={{
            fontFamily: '"Press Start 2P", monospace',
            fontSize: "clamp(2rem, 6vw, 5rem)",
            lineHeight: 1.15,
            textShadow: "4px 4px 0px rgba(168,85,247,0.95)",
          }}
        >
          DRIVERMADE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-8 max-w-3xl text-white"
          style={{
            fontFamily: '"Press Start 2P", monospace',
            fontSize: "clamp(0.7rem, 1.2vw, 1rem)",
            lineHeight: 1.9,
          }}
        >
          Unlock your vehicle's true potential 
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 14 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.7, delay: 0.3 }}
           className="mt-12 flex flex-col sm:flex-row gap-4 relative z-30"
        >
               <Link 
                 href="/projects"
                 className="w-full sm:w-auto px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white rounded font-bold transition-all duration-300 flex items-center justify-center shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)]"
                 style={{ fontFamily: '"Press Start 2P", monospace', fontSize: "0.65rem", lineHeight: "1.5" }}
               >
                 Explore Builds
                 <ArrowRight className="w-4 h-4 ml-3" />
               </Link>
               <Link 
                 href="/services"
                 className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded font-bold backdrop-blur-sm transition-all duration-300 flex items-center justify-center border border-white/10"
                 style={{ fontFamily: '"Press Start 2P", monospace', fontSize: "0.65rem", lineHeight: "1.5" }}
               >
                 View Services
               </Link>
        </motion.div>
      </div>

      {/* glowing ship trail near bottom */}
      <motion.div
        className="absolute bottom-24 left-1/2 z-10 h-4"
        style={{
          width: "190px",
          marginLeft: "-95px",
          background:
            "linear-gradient(90deg, rgba(168,85,247,0) 0%, rgba(168,85,247,0.35) 20%, rgba(236,72,153,0.95) 55%, rgba(255,255,255,0.98) 100%)",
          boxShadow:
            "0 0 12px rgba(236,72,153,0.95), 0 0 26px rgba(168,85,247,0.75), 0 0 55px rgba(168,85,247,0.35)",
          filter: "blur(1px)",
          clipPath:
            "polygon(0% 60%, 8% 55%, 16% 62%, 26% 50%, 35% 58%, 46% 45%, 57% 52%, 70% 42%, 82% 48%, 100% 50%, 100% 70%, 82% 72%, 70% 66%, 57% 74%, 46% 68%, 35% 75%, 26% 70%, 16% 78%, 8% 70%, 0% 72%)",
        }}
        animate={{
          x: [-20, 20, -20],
          opacity: [0.7, 1, 0.7],
          scaleX: [0.96, 1.05, 0.96],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-[86px] left-1/2 h-12 w-44 -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(236,72,153,0.45) 0%, rgba(168,85,247,0.22) 45%, transparent 80%)",
          filter: "blur(10px)",
        }}
        animate={{ opacity: [0.35, 0.85, 0.35] }}
        transition={{
          duration: 1.8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    </section>
  );
}