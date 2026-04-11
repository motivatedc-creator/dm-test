"use client";

import { useEffect, useRef, useState } from "react";

type Trail = {
  id: number;
  x: number;
  y: number;
  angle: number;
  length: number;
  width: number;
};

export function CursorTracer() {
  const [isMobile, setIsMobile] = useState(false);
  const [trails, setTrails] = useState<Trail[]>([]);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const prevRef = useRef({ x: 0, y: 0 });
  const idRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastSpawnRef = useRef(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const animateCursor = () => {
      const { x, y } = mouseRef.current;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x - 14}px, ${y - 14}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animateCursor);
    };

    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;

      const dx = x - prevRef.current.x;
      const dy = y - prevRef.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

      mouseRef.current = { x, y };

      if (now - lastSpawnRef.current > 14 && speed > 1.5) {
        lastSpawnRef.current = now;

        const streak: Trail = {
          id: idRef.current++,
          x,
          y,
          angle,
          length: Math.min(90, 24 + speed * 2.4),
          width: Math.min(10, 3 + speed * 0.12),
        };

        setTrails((prev) => [...prev.slice(-20), streak]);

        window.setTimeout(() => {
          setTrails((prev) => prev.filter((t) => t.id !== streak.id));
        }, 180);
      }

      prevRef.current = { x, y };
    };

    rafRef.current = requestAnimationFrame(animateCursor);
    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile) return;

    setTrails([]);
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {trails.map((trail) => (
        <span
          key={trail.id}
          className="pointer-events-none fixed z-[9998]"
          style={{
            left: trail.x - trail.length,
            top: trail.y - trail.width / 2,
            width: trail.length,
            height: trail.width,
            transform: `rotate(${trail.angle}deg)`,
            transformOrigin: "100% 50%",
            borderRadius: "999px",
            background:
              "linear-gradient(90deg, rgba(168,85,247,0) 0%, rgba(168,85,247,0.18) 25%, rgba(192,132,252,0.65) 70%, rgba(255,255,255,0.95) 100%)",
            boxShadow:
              "0 0 10px rgba(168,85,247,0.55), 0 0 22px rgba(168,85,247,0.35), 0 0 34px rgba(255,255,255,0.18)",
            opacity: 0.95,
          }}
        />
      ))}

      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-7 w-7 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(216,180,254,0.92) 30%, rgba(168,85,247,0.72) 58%, rgba(168,85,247,0.08) 100%)",
          boxShadow:
            "0 0 12px rgba(255,255,255,0.9), 0 0 28px rgba(192,132,252,0.9), 0 0 60px rgba(168,85,247,0.55)",
          mixBlendMode: "screen",
        }}
      />
    </>
  );
}