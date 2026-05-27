"use client";

import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let dx = mx;
    let dy = my;

    let hover = false;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      hover = !!t?.closest("a, button, [data-cursor='hover'], input, textarea");
    };

    let rafId = 0;
    const tick = () => {
      // ease ring
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      // dot follows fast
      dx += (mx - dx) * 0.55;
      dy += (my - dy) * 0.55;

      if (ringRef.current) {
        const scale = hover ? 1.7 : 1;
        ringRef.current.style.transform = `translate3d(${rx - 18}px, ${
          ry - 18
        }px, 0) scale(${scale})`;
        ringRef.current.style.opacity = hover ? "1" : "0.7";
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dx - 3}px, ${dy - 3}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[120] h-9 w-9 rounded-full border border-white/40 backdrop-blur-[1px] mix-blend-difference"
        style={{ transition: "opacity 0.2s ease" }}
      />
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[120] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
      />
    </>
  );
}
