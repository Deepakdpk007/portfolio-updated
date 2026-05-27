"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, FileText } from "lucide-react";
import { profile } from "@/lib/data";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { GridBg, NoiseOverlay } from "@/components/ui/grid-bg";
import { AIOrb } from "@/components/effects/ai-orb";

const ParticleUniverse = dynamic(
  () =>
    import("@/components/three/particle-universe").then((m) => m.ParticleUniverse),
  { ssr: false, loading: () => null }
);

const headlineWords = "Building Intelligent Systems For The Future.".split(" ");

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* 3D Universe */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <ParticleUniverse />
      </div>

      {/* Layers */}
      <GridBg className="opacity-60" />
      <NoiseOverlay />

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#04060B_85%)]" />

      {/* Floating ambient blobs */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-electric-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-[380px] w-[380px] rounded-full bg-neon-500/12 blur-[120px]" />

      {/* AI orb cursor companion */}
      <AIOrb />

      {/* Top scanline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-screen overflow-hidden opacity-[0.15]">
        <div className="absolute left-0 right-0 h-px animate-scan-line bg-gradient-to-r from-transparent via-electric-300 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-32 pt-40 md:pt-48">
        {/* HUD strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.32em] text-white/45"
        >
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            online · {profile.location}
          </span>
          <span className="hidden sm:inline">// scene 01 — entry</span>
          <span className="hidden md:inline text-white/30">N 12.97° · E 77.59°</span>
        </motion.div>

        {/* Headline */}
        <h1 className="text-balance font-display text-[12vw] leading-[0.95] tracking-tight md:text-[7.5vw] lg:text-[6.4rem] xl:text-[7.4rem]">
          {headlineWords.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 1.1,
                delay: 2.5 + i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mr-3 inline-block text-gradient md:mr-5"
            >
              {w}
            </motion.span>
          ))}
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-base text-white/65 md:text-lg"
        >
          <span className="text-white/85">{profile.subtagline}.</span>{" "}
          Designing LLM systems, RAG architectures, and intelligent backend
          services that ship to production.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 3.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <MagneticButton href="#projects" variant="primary">
            Explore Systems
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href={profile.resume} target="_blank" variant="outline">
            <FileText className="h-4 w-4" />
            Resume
          </MagneticButton>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/75 transition-all hover:border-electric-400/40 hover:bg-electric-500/10 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/75 transition-all hover:border-electric-400/40 hover:bg-electric-500/10 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Telemetry strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 3.3 }}
          className="mt-16 grid max-w-2xl grid-cols-3 gap-4 border-y border-white/5 py-4 font-mono text-[10px] uppercase tracking-[0.28em] text-white/40 md:gap-8"
        >
          <div>
            <div className="text-electric-400/80">[01]</div>
            <div className="mt-1 text-white/70">LLM · RAG</div>
          </div>
          <div>
            <div className="text-neon-400/80">[02]</div>
            <div className="mt-1 text-white/70">Backend</div>
          </div>
          <div>
            <div className="text-cyan-400/80">[03]</div>
            <div className="mt-1 text-white/70">DSA · 500+</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 0.8 }}
        className="absolute inset-x-0 bottom-6 mx-auto flex w-fit flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-white/45 hover:text-white"
        aria-label="Scroll to About"
      >
        <span>scroll</span>
        <span className="relative h-7 w-[1px] overflow-hidden bg-white/15">
          <span className="absolute inset-0 -translate-y-full animate-[scan-line_2s_ease-in-out_infinite] bg-gradient-to-b from-electric-400 to-transparent" />
        </span>
        <ArrowDown className="h-3 w-3" />
      </motion.a>
    </section>
  );
}
