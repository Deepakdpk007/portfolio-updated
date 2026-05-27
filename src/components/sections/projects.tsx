"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Github, Cpu } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { SectionLabel } from "@/components/ui/section-label";
import { GridBg, NoiseOverlay } from "@/components/ui/grid-bg";
import { cn } from "@/lib/utils";

const accentMap = {
  blue: {
    glow: "from-electric-500/30 via-electric-400/10 to-transparent",
    border: "hover:border-electric-400/40",
    chip: "bg-electric-500/10 text-electric-400 border-electric-400/30",
    line: "via-electric-400/60",
    halo: "bg-electric-500/20",
  },
  purple: {
    glow: "from-neon-500/30 via-neon-400/10 to-transparent",
    border: "hover:border-neon-400/40",
    chip: "bg-neon-500/10 text-neon-400 border-neon-400/30",
    line: "via-neon-400/60",
    halo: "bg-neon-500/20",
  },
  cyan: {
    glow: "from-cyan-400/30 via-cyan-400/10 to-transparent",
    border: "hover:border-cyan-400/40",
    chip: "bg-cyan-500/10 text-cyan-400 border-cyan-400/30",
    line: "via-cyan-400/60",
    halo: "bg-cyan-500/20",
  },
  emerald: {
    glow: "from-emerald-400/30 via-emerald-400/10 to-transparent",
    border: "hover:border-emerald-400/40",
    chip: "bg-emerald-500/10 text-emerald-400 border-emerald-400/30",
    line: "via-emerald-400/60",
    halo: "bg-emerald-500/20",
  },
} as const;

function ProjectChamber({ project, index }: { project: Project; index: number }) {
  const accent = accentMap[project.accent];
  const cardRef = useRef<HTMLDivElement | null>(null);

  // 3D tilt
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 6);
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1000 relative"
    >
      <div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={reset}
        className={cn(
          "preserve-3d group relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.03] to-transparent transition-all duration-500",
          accent.border
        )}
        data-cursor="hover"
      >
        <motion.div
          style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
          className="relative grid gap-0 lg:grid-cols-12"
        >
          {/* Visual column */}
          <div className="relative overflow-hidden border-b border-white/5 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className={cn("absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl", accent.halo)} />
            <ProjectArtwork project={project} index={index} />
          </div>

          {/* Content */}
          <div className="relative flex flex-col p-7 lg:col-span-7 lg:p-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
              <span className="text-electric-400/80">/{String(index + 1).padStart(2, "0")}</span>
              <span className="text-white/30">·</span>
              <span>{project.kicker}</span>
            </div>

            <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
              {project.title}
            </h3>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/65">
              {project.summary}
            </p>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-white/50">
              {project.description}
            </p>

            {/* Metrics */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/5 py-4">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-xl font-semibold text-white md:text-2xl">
                    {m.value}
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] text-white/45">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Stack */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                    accent.chip
                  )}
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12px] font-medium text-black transition-transform hover:scale-105"
                >
                  Open System
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[12px] text-white/85 transition-colors hover:border-white/30 hover:bg-white/10"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Spotlight follow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(96,165,250,0.10), transparent 65%)",
          }}
        />
        {/* Top accent line */}
        <div className={cn("pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent", accent.line)} />
      </div>
    </motion.article>
  );
}

function ProjectArtwork({ project, index }: { project: Project; index: number }) {
  // Each project gets a distinct cinematic visual
  switch (project.id) {
    case "quant":
      return <QuantArtwork />;
    case "ecosentinel":
      return <SentinelArtwork />;
    case "churnsense":
      return <ChurnArtwork />;
    case "smartprep":
      return <SmartPrepArtwork />;
    case "codelog":
      return <CodeLogArtwork />;
    default:
      return <DefaultArtwork index={index} />;
  }
}

function QuantArtwork() {
  // multi-agent orchestration visualization
  return (
    <div className="relative flex h-72 items-center justify-center overflow-hidden lg:h-full lg:min-h-[460px]">
      <GridBg fade bright className="opacity-50" />
      <svg viewBox="0 0 400 400" className="h-full w-full max-w-[460px] p-6">
        <defs>
          <linearGradient id="qg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <radialGradient id="qcore">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* core */}
        <circle cx="200" cy="200" r="80" fill="url(#qcore)" />
        <circle cx="200" cy="200" r="34" fill="none" stroke="url(#qg)" strokeWidth="1.2" />
        <circle cx="200" cy="200" r="6" fill="#fff" />

        {/* agent satellites */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const a = (i / 7) * Math.PI * 2;
          const r = 130;
          const x = 200 + Math.cos(a) * r;
          const y = 200 + Math.sin(a) * r;
          return (
            <g key={i}>
              <line
                x1="200"
                y1="200"
                x2={x}
                y2={y}
                stroke="rgba(96,165,250,0.4)"
                strokeWidth="0.8"
                strokeDasharray="3 3"
              >
                <animate attributeName="stroke-dashoffset" values="0;-12" dur={`${1.2 + i * 0.2}s`} repeatCount="indefinite" />
              </line>
              <circle cx={x} cy={y} r="6" fill="#0B0F1A" stroke="url(#qg)" strokeWidth="1.5">
                <animate attributeName="r" values="6;8;6" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}

        {/* market candle ticker */}
        {Array.from({ length: 18 }).map((_, i) => {
          const h = 8 + Math.sin(i * 1.3) * 6 + Math.random() * 4;
          const up = i % 3 !== 0;
          return (
            <rect
              key={i}
              x={20 + i * 18}
              y={365 - h}
              width="6"
              height={h}
              fill={up ? "#22d3ee" : "#a855f7"}
              opacity="0.7"
            />
          );
        })}
        <line x1="14" y1="370" x2="386" y2="370" stroke="rgba(255,255,255,0.12)" />
      </svg>
    </div>
  );
}

function SentinelArtwork() {
  return (
    <div className="relative flex h-72 items-center justify-center overflow-hidden lg:h-full lg:min-h-[460px]">
      <GridBg fade bright className="opacity-50" />
      <svg viewBox="0 0 400 300" className="h-full w-full max-w-[480px] p-6">
        <defs>
          <linearGradient id="sg" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
        {/* axes */}
        <line x1="20" y1="240" x2="380" y2="240" stroke="rgba(255,255,255,0.1)" />
        {/* normal series */}
        <path
          d="M20 200 Q60 180, 90 195 T160 190 T230 200 T300 195 T380 190"
          fill="none"
          stroke="url(#sg)"
          strokeWidth="2"
        />
        {/* anomaly markers */}
        {[
          { x: 130, y: 110 },
          { x: 250, y: 130 },
          { x: 320, y: 95 },
        ].map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="14" fill="rgba(168,85,247,0.18)">
              <animate attributeName="r" values="14;22;14" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={p.x} cy={p.y} r="4" fill="#a855f7" />
            <line x1={p.x} y1={p.y} x2={p.x} y2={240} stroke="rgba(168,85,247,0.4)" strokeDasharray="2 3" />
          </g>
        ))}
        {/* legend */}
        <g transform="translate(20,20)" fontFamily="monospace" fontSize="9" fill="rgba(255,255,255,0.5)">
          <circle cx="6" cy="6" r="3" fill="#22d3ee" />
          <text x="14" y="9">SIGNAL</text>
          <circle cx="60" cy="6" r="3" fill="#a855f7" />
          <text x="68" y="9">ANOMALY</text>
        </g>
        {/* tick labels */}
        <g fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,0.35)">
          <text x="20" y="260">t-30d</text>
          <text x="180" y="260">t-15d</text>
          <text x="350" y="260">now</text>
        </g>
      </svg>
    </div>
  );
}

function ChurnArtwork() {
  // SHAP-style horizontal bars
  const bars = [
    { name: "tenure", v: 0.82, sign: "neg" },
    { name: "monthly_charges", v: 0.61, sign: "pos" },
    { name: "contract_type", v: 0.55, sign: "neg" },
    { name: "support_tickets", v: 0.42, sign: "pos" },
    { name: "payment_method", v: 0.31, sign: "pos" },
    { name: "internet_service", v: 0.25, sign: "neg" },
  ];
  return (
    <div className="relative flex h-72 items-center justify-center overflow-hidden lg:h-full lg:min-h-[460px]">
      <GridBg fade bright className="opacity-50" />
      <div className="w-full max-w-[480px] p-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
        <div className="mb-4 flex items-center justify-between">
          <span>shap · feature impact</span>
          <span className="text-neon-400">churn=0.73</span>
        </div>
        <div className="space-y-2">
          {bars.map((b) => (
            <div key={b.name} className="flex items-center gap-2">
              <span className="w-32 truncate text-white/60">{b.name}</span>
              <div className="relative h-4 flex-1 rounded-sm bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${b.v * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "absolute inset-y-0 rounded-sm",
                    b.sign === "pos"
                      ? "bg-gradient-to-r from-neon-500/80 to-neon-400/40"
                      : "bg-gradient-to-r from-electric-500/80 to-electric-400/40"
                  )}
                />
              </div>
              <span className="w-10 text-right text-white/65">{b.v.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SmartPrepArtwork() {
  return (
    <div className="relative flex h-72 items-center justify-center overflow-hidden lg:h-full lg:min-h-[460px]">
      <GridBg fade bright className="opacity-50" />
      <svg viewBox="0 0 400 320" className="h-full w-full max-w-[480px] p-6">
        <defs>
          <linearGradient id="rmg" x1="0" x2="1">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        {/* roadmap path */}
        <path
          d="M30 270 Q120 220, 130 160 T240 90 T360 50"
          fill="none"
          stroke="url(#rmg)"
          strokeWidth="2"
          strokeDasharray="4 6"
        >
          <animate attributeName="stroke-dashoffset" values="0;-30" dur="3s" repeatCount="indefinite" />
        </path>
        {/* milestones */}
        {[
          { x: 30, y: 270, label: "FOUNDATIONS" },
          { x: 130, y: 160, label: "DSA" },
          { x: 240, y: 90, label: "SYSTEMS" },
          { x: 360, y: 50, label: "SHIP" },
        ].map((m, i) => (
          <g key={i}>
            <circle cx={m.x} cy={m.y} r="14" fill="rgba(34,211,238,0.12)">
              <animate attributeName="r" values="14;20;14" dur="2.4s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={m.x} cy={m.y} r="5" fill="#22d3ee" />
            <text
              x={m.x}
              y={m.y + 30}
              fontFamily="monospace"
              fontSize="9"
              fill="rgba(255,255,255,0.55)"
              textAnchor="middle"
            >
              {m.label}
            </text>
          </g>
        ))}
        {/* progress meter */}
        <g transform="translate(30,300)">
          <rect width="340" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          <rect width="240" height="6" rx="3" fill="url(#rmg)" />
        </g>
      </svg>
    </div>
  );
}

function CodeLogArtwork() {
  const lines = [
    "$ codelog --watch",
    "› streams: 6 active",
    "› flow ↑ 27% this week",
    "› next: deep_work block",
    "› log: refactor /agents/* ✓",
    "› reminder: ship rag-v2",
  ];
  return (
    <div className="relative flex h-72 items-center justify-center overflow-hidden lg:h-full lg:min-h-[460px]">
      <GridBg fade bright className="opacity-50" />
      <div className="w-full max-w-[460px] p-6">
        <div className="rounded-lg border border-white/10 bg-black/50 font-mono text-[12px] text-white/70 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            <span className="ml-2 text-[10px] uppercase tracking-[0.24em] text-white/40">
              ~/codelog
            </span>
          </div>
          <div className="space-y-1.5 px-4 py-4">
            {lines.map((l, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -6 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                className={i === 0 ? "text-electric-400" : ""}
              >
                {l}
              </motion.div>
            ))}
            <div className="flex items-center text-electric-400">
              <span>›</span>
              <span className="ml-2 inline-block h-3 w-1.5 animate-pulse bg-electric-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DefaultArtwork({ index }: { index: number }) {
  return (
    <div className="relative flex h-72 items-center justify-center overflow-hidden lg:h-full lg:min-h-[460px]">
      <GridBg fade bright className="opacity-50" />
      <div className="font-mono text-6xl text-white/15">{String(index + 1).padStart(2, "0")}</div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-32">
      <NoiseOverlay className="opacity-[0.08]" />
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-electric-500/8 blur-[160px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="04" label="Systems" scene="scene · digital chambers" />

        <div className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-balance font-display text-4xl leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            Selected{" "}
            <span className="text-gradient-cool">systems shipped.</span>
          </h2>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-white/50">
            <Cpu className="h-3.5 w-3.5 text-electric-400" />
            {projects.length} chambers · live
          </div>
        </div>

        <div className="mt-14 space-y-10">
          {projects.map((p, i) => (
            <ProjectChamber key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
