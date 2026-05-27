"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: x, transformOrigin: "0% 50%" }}
      className="fixed inset-x-0 top-0 z-[110] h-[2px] bg-gradient-to-r from-electric-400 via-cyan-400 to-neon-400 shadow-[0_0_20px_rgba(96,165,250,0.6)]"
    />
  );
}
