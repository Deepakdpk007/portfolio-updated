"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";
import { skills } from "@/lib/data";
import { SectionLabel } from "@/components/ui/section-label";
import { GridBg } from "@/components/ui/grid-bg";
import { cn } from "@/lib/utils";

const groupColor: Record<string, { dot: string; glow: string; ring: string }> = {
  "AI/ML": {
    dot: "bg-electric-400",
    glow: "shadow-[0_0_24px_rgba(96,165,250,0.6)]",
    ring: "ring-electric-400/40",
  },
  Backend: {
    dot: "bg-neon-400",
    glow: "shadow-[0_0_24px_rgba(168,85,247,0.55)]",
    ring: "ring-neon-400/40",
  },
  Frontend: {
    dot: "bg-cyan-400",
    glow: "shadow-[0_0_24px_rgba(34,211,238,0.55)]",
    ring: "ring-cyan-400/40",
  },
  Foundations: {
    dot: "bg-emerald-400",
    glow: "shadow-[0_0_24px_rgba(52,211,153,0.55)]",
    ring: "ring-emerald-400/40",
  },
};

export function Skills() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const counterRotate = useTransform(scrollYProgress, [0, 1], [30, -30]);

  // Layout nodes around concentric orbits, deterministic
  const nodes = useMemo(() => {
    const orbits = [
      { r: 130, items: skills.filter((s) => s.group === "AI/ML") },
      { r: 220, items: skills.filter((s) => s.group === "Backend") },
      { r: 300, items: skills.filter((s) => s.group === "Frontend") },
      { r: 380, items: skills.filter((s) => s.group === "Foundations") },
    ];
    const placed: { name: string; group: string; x: number; y: number; r: number; level: number }[] = [];
    for (const orbit of orbits) {
      const n = orbit.items.length;
      orbit.items.forEach((s, i) => {
        const angle = (i / n) * Math.PI * 2 + (orbit.r / 1000);
        placed.push({
          name: s.name,
          group: s.group,
          x: Math.cos(angle) * orbit.r,
          y: Math.sin(angle) * orbit.r,
          r: orbit.r,
          level: s.level,
        });
      });
    }
    return placed;
  }, []);

  return (
    <section id="skills" ref={ref} className="relative overflow-hidden py-32">
      <GridBg fade className="opacity-30" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-neon-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="03" label="Stack" scene="scene · neural lattice" />

        <div className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-balance font-display text-4xl leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            A toolkit forged for
            <br />
            <span className="text-gradient-cool">intelligent systems.</span>
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-white/55">
            Concentric orbits — every layer compounds. Move through them like
            you’d navigate a neural lattice: closer to the core, deeper the
            specialization.
          </p>
        </div>

        {/* Orbits */}
        <div className="relative mt-16 hidden h-[820px] items-center justify-center md:flex">
          <motion.div
            style={{ rotate }}
            className="relative h-[820px] w-[820px]"
          >
            {/* Orbit rings */}
            {[130, 220, 300, 380].map((r) => (
              <div
                key={r}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]"
                style={{ width: r * 2, height: r * 2 }}
              />
            ))}

            {/* Core */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full">
                <div className="absolute inset-0 animate-pulse-glow rounded-full bg-electric-400/30 blur-2xl" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-electric-500/30 via-cyan-400/20 to-neon-500/30 backdrop-blur">
                  <div className="text-center">
                    <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-white/60">
                      core
                    </div>
                    <div className="font-display text-base font-semibold">AI</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Connection lines from core */}
            <svg
              className="pointer-events-none absolute inset-0"
              viewBox="-410 -410 820 820"
              aria-hidden
            >
              <defs>
                <linearGradient id="line-grad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="rgba(96,165,250,0.6)" />
                  <stop offset="100%" stopColor="rgba(168,85,247,0.05)" />
                </linearGradient>
              </defs>
              {nodes.map((n, i) => (
                <line
                  key={i}
                  x1="0"
                  y1="0"
                  x2={n.x}
                  y2={n.y}
                  stroke="url(#line-grad)"
                  strokeWidth="0.6"
                  strokeOpacity="0.4"
                />
              ))}
            </svg>

            {/* Nodes */}
            {nodes.map((n, i) => {
              const c = groupColor[n.group];
              return (
                <motion.div
                  key={n.name}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 0.6, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    left: `calc(50% + ${n.x}px)`,
                    top: `calc(50% + ${n.y}px)`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div style={{ rotate: counterRotate }}>
                    <div
                      className={cn(
                        "group relative flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3.5 py-1.5 text-[12px] backdrop-blur transition-all hover:border-white/30 hover:bg-black/60",
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot, c.glow)} />
                      <span className="text-white/85">{n.name}</span>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Mobile fallback list */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:hidden">
          {(["AI/ML", "Backend", "Frontend", "Foundations"] as const).map((g) => (
            <div key={g} className="glass rounded-xl p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", groupColor[g].dot)} />
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/55">
                  {g}
                </span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {skills
                  .filter((s) => s.group === g)
                  .map((s) => (
                    <li
                      key={s.name}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-white/80"
                    >
                      {s.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.24em] text-white/55">
          {(["AI/ML", "Backend", "Frontend", "Foundations"] as const).map((g) => (
            <div key={g} className="flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full", groupColor[g].dot, groupColor[g].glow)} />
              {g}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
