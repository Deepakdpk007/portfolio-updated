"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  target?: string;
  variant?: "primary" | "ghost" | "outline";
  strength?: number;
  asChild?: boolean;
};

export const MagneticButton = React.forwardRef<HTMLElement, Props>(
  function MagneticButton(
    { className, children, href, target, variant = "primary", strength = 0.3, ...rest },
    _ref
  ) {
    const ref = useRef<HTMLDivElement | null>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.5 });
    const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.5 });

    const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      x.set(dx * strength);
      y.set(dy * strength);
    };
    const reset = () => {
      x.set(0);
      y.set(0);
    };

    const base =
      "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors";
    const variants = {
      primary:
        "bg-white text-black hover:bg-white/90 shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)]",
      outline:
        "border border-white/15 bg-white/[0.04] text-white hover:border-electric-400/40 hover:bg-electric-500/10",
      ghost: "text-white/80 hover:text-white",
    } as const;

    const inner = (
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ x: sx, y: sy }}
        className="inline-block"
      >
        <motion.span
          className={cn(base, variants[variant], className)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {children}
        </motion.span>
      </motion.div>
    );

    if (href) {
      return (
        <a href={href} target={target} rel={target ? "noreferrer" : undefined}>
          {inner}
        </a>
      );
    }
    return <button {...rest}>{inner}</button>;
  }
);
