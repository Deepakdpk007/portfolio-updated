"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionLabel({
  index,
  label,
  scene,
  className,
}: {
  index: string;
  label: string;
  scene?: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.32em] text-white/45",
        className
      )}
    >
      <span className="text-electric-400/80">{index}</span>
      <span className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-electric-400/50 to-transparent" />
      <span className="text-white/65">{label}</span>
      {scene && (
        <>
          <span className="h-px w-6 bg-white/15" />
          <span className="text-white/30">{scene}</span>
        </>
      )}
    </motion.div>
  );
}
