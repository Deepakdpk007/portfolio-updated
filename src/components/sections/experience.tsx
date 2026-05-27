"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import { SectionLabel } from "@/components/ui/section-label";
import { GridBg } from "@/components/ui/grid-bg";
import { Terminal } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-32">
      <GridBg fade className="opacity-30" />
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-cyan-500/8 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="05" label="Mission Log" scene="scene · trajectory" />

        <div className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-balance font-display text-4xl leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            Trajectory through{" "}
            <span className="text-gradient-cool">production AI.</span>
          </h2>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-white/50">
            <Terminal className="h-3.5 w-3.5 text-electric-400" />
            log · transmitting
          </div>
        </div>

        <div className="mt-14 space-y-8">
          {experience.map((e, i) => (
            <motion.article
              key={e.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              className="group relative grid gap-6 lg:grid-cols-12"
            >
              {/* Left: Timestamp */}
              <div className="lg:col-span-3">
                <div className="sticky top-24 font-mono text-[11px] uppercase tracking-[0.28em] text-white/45">
                  <div className="text-electric-400/85">[{String(i + 1).padStart(2, "0")}]</div>
                  <div className="mt-2">{e.period}</div>
                  <div className="mt-1 text-white/35">{e.location}</div>
                </div>
              </div>

              {/* Right: Mission card */}
              <div className="lg:col-span-9">
                <div className="glass-strong relative rounded-2xl p-6 md:p-7">
                  {/* Top scan strip */}
                  <div className="mb-5 flex items-center justify-between border-b border-white/5 pb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
                    <span>› mission · {String(i + 1).padStart(3, "0")}</span>
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
                      verified
                    </span>
                  </div>

                  <h3 className="font-display text-2xl text-white md:text-[26px]">
                    {e.role}
                  </h3>
                  <div className="mt-1 text-sm text-white/60">{e.company}</div>

                  <ul className="mt-5 space-y-2.5">
                    {e.bullets.map((b, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: j * 0.06 }}
                        className="flex gap-3 text-[14px] leading-relaxed text-white/70"
                      >
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-electric-400 shadow-[0_0_8px_rgba(96,165,250,0.7)]" />
                        <span>{b}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {e.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/70"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Decorative corner brackets */}
                  <div className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-electric-400/40" />
                  <div className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-electric-400/40" />
                  <div className="pointer-events-none absolute left-3 bottom-3 h-3 w-3 border-b border-l border-electric-400/40" />
                  <div className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-b border-r border-electric-400/40" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
