"use client";

import { useEffect, useRef, useState } from "react";

export function AIOrb() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    let mx = window.innerWidth - 80;
    let my = window.innerHeight - 80;
    let x = mx;
    let y = my;

    const onMove = (e: MouseEvent) => {
      // Trail with offset
      mx = e.clientX + 40;
      my = e.clientY + 50;
    };

    let raf = 0;
    const tick = () => {
      x += (mx - x) * 0.06;
      y += (my - y) * 0.06;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x - 28}px, ${y - 28}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[80] h-14 w-14"
    >
      <div className="relative h-full w-full">
        <div className="absolute inset-0 animate-pulse-glow rounded-full bg-electric-400/40 blur-2xl" />
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-electric-400/40 via-cyan-300/30 to-neon-400/40 backdrop-blur" />
        <div className="absolute inset-3 rounded-full border border-white/30" />
        <div className="absolute inset-[42%] rounded-full bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.7)]" />
      </div>
    </div>
  );
}
