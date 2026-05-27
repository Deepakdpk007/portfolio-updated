"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { aboutMetrics, aboutTimeline, profile } from "@/lib/data";
import { SectionLabel } from "@/components/ui/section-label";
import { GridBg } from "@/components/ui/grid-bg";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });
  const display = useTransform(spring, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-32">
      <GridBg fade className="opacity-30" />
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-electric-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="02" label="About" scene="scene · origin" />

        <div className="mt-10 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-balance font-display text-4xl leading-[1.1] tracking-tight md:text-5xl lg:text-6xl"
            >
              An engineer obsessed with{" "}
              <span className="text-gradient-cool">intelligent systems</span> that
              ship.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="mt-6 text-base leading-relaxed text-white/65 md:text-[17px]"
            >
              I’m {profile.name.split(" ")[0]} — building LLM systems, RAG
              pipelines, and FastAPI backends that solve real problems at
              production scale. I think in architectures, write in algorithms,
              and ship with a product mindset.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.9, delay: 0.18 }}
              className="mt-4 text-base leading-relaxed text-white/55"
            >
              Currently engineering enterprise AI systems at{" "}
              <span className="text-white/80">Ecolab Digital Center</span>,
              orchestrating retrieval, reasoning, and reliability into one
              cohesive surface.
            </motion.p>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {aboutMetrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  className="group relative rounded-xl border border-white/8 bg-white/[0.02] p-4 transition-colors hover:border-electric-400/30"
                >
                  <div className="font-display text-2xl font-semibold text-white md:text-3xl">
                    <Counter value={m.value} suffix={m.suffix} />
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                    {m.label}
                  </div>
                  <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity group-hover:opacity-100 [background:radial-gradient(180px_circle_at_var(--mx,50%)_var(--my,50%),rgba(96,165,250,0.18),transparent_70%)]" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Connector */}
              <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-electric-400/50 via-white/10 to-transparent md:left-4" />

              <ul className="space-y-5">
                {aboutTimeline.map((node, i) => (
                  <motion.li
                    key={node.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-15%" }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="relative pl-10 md:pl-14"
                  >
                    {/* Node */}
                    <span className="absolute left-1.5 top-3 flex h-3.5 w-3.5 items-center justify-center md:left-2.5">
                      <span className="absolute inset-0 animate-ping rounded-full bg-electric-400/40" />
                      <span className="relative inline-block h-2 w-2 rounded-full bg-electric-400 shadow-[0_0_12px_rgba(96,165,250,0.7)]" />
                    </span>

                    <div className="glass rounded-xl p-5 transition-all hover:border-white/15">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-electric-400/85">
                          {node.tag}
                        </span>
                        <span className="text-[12px] text-white/40">·</span>
                        <span className="font-mono text-[11px] text-white/50">
                          {node.year}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl text-white">
                        {node.title}
                      </h3>
                      <div className="text-sm text-white/55">{node.org}</div>
                      <p className="mt-3 text-[14px] leading-relaxed text-white/65">
                        {node.body}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
