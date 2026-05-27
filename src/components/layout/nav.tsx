"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Nav() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-4 transition-all duration-500",
        scrolled ? "pt-3" : "pt-6"
      )}
    >
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className={cn(
          "relative flex w-full max-w-5xl items-center justify-between gap-3 rounded-full px-4 py-2.5 transition-all duration-500",
          scrolled
            ? "glass-strong shadow-[0_8px_40px_-12px_rgba(0,0,0,0.5)]"
            : "border border-white/[0.06] bg-white/[0.02] backdrop-blur-md"
        )}
      >
        <a
          href="#hero"
          className="group flex items-center gap-2 pl-1 text-sm font-medium tracking-wide"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-gradient-to-br from-electric-500/30 to-neon-500/30 text-[10px] font-bold tracking-tighter">
            <span className="absolute inset-0 rounded-md bg-gradient-to-br from-electric-400/30 to-neon-400/30 opacity-0 blur transition-opacity group-hover:opacity-100" />
            DP
          </span>
          <span className="hidden sm:inline text-white/80">deepak<span className="text-electric-400">.dev</span></span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-[12px] uppercase tracking-[0.18em] transition-colors",
                  active === l.id ? "text-white" : "text-white/55 hover:text-white"
                )}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-electric-500/20 via-cyan-400/15 to-neon-500/20 ring-1 ring-white/10"
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="group hidden md:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white/85 transition-all hover:border-electric-400/40 hover:bg-electric-500/10"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Available
          </a>
          <button
            onClick={() => setOpen((s) => !s)}
            className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5"
            aria-label="Toggle navigation"
          >
            <span className="relative block h-3 w-3.5">
              <span
                className={cn(
                  "absolute left-0 top-0 h-[1.5px] w-full bg-white transition-all",
                  open && "translate-y-1.5 rotate-45"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1.5 h-[1.5px] w-full bg-white transition-all",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-3 h-[1.5px] w-full bg-white transition-all",
                  open && "-translate-y-1.5 -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute left-4 right-4 top-[68px] md:hidden glass-strong rounded-2xl p-3"
          >
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-sm uppercase tracking-[0.2em] transition-colors",
                      active === l.id
                        ? "bg-white/5 text-white"
                        : "text-white/60 hover:text-white"
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
