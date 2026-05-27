"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const lines = [
  "› init kernel.deepak",
  "› mount neural-cores …",
  "› auth biometrics ✓",
  "› stream → portfolio.boot",
];

export function BootLoader() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1700);
      setProgress(t);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-void"
        >
          <motion.div
            exit={{ scale: 1.05, filter: "blur(20px)" }}
            transition={{ duration: 0.6 }}
            className="relative w-[min(92vw,520px)]"
          >
            {/* Glow halo */}
            <div className="pointer-events-none absolute -inset-20 -z-10">
              <div className="absolute inset-0 rounded-full bg-electric-500/10 blur-3xl" />
              <div className="absolute inset-10 rounded-full bg-neon-500/10 blur-3xl" />
            </div>

            <div className="glass-strong rounded-2xl p-6">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
                <div className="flex items-center gap-2">
                  <span className="relative inline-flex h-2 w-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-electric-400/60" />
                    <span className="relative inline-block h-2 w-2 rounded-full bg-electric-400" />
                  </span>
                  deepak.os
                </div>
                <div>v.2026</div>
              </div>

              <div className="mt-5 space-y-1.5 font-mono text-[12px] text-white/70">
                {lines.map((l, i) => (
                  <motion.div
                    key={l}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.18, duration: 0.4 }}
                  >
                    {l}
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 h-[3px] overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-electric-400 via-cyan-400 to-neon-400"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                <span>booting experience</span>
                <span>{Math.round(progress * 100)}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
