"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

interface ScrollScrubRevealProps {
  readonly children: React.ReactNode;
  readonly variant?: "rise" | "left" | "right" | "zoom";
  readonly className?: string;
}

export function ScrollScrubReveal({
  children,
  variant = "rise",
  className = "",
}: ScrollScrubRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 12%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.28,
  });

  const opacity = useTransform(smooth, [0, 0.22, 0.85, 1], [0, 1, 1, 0.85]);
  const y = useTransform(
    smooth,
    [0, 0.24, 0.85, 1],
    variant === "rise" ? [42, 0, 0, -16] : [16, 0, 0, -8]
  );
  const x = useTransform(
    smooth,
    [0, 0.25],
    variant === "left" ? [-44, 0] : variant === "right" ? [44, 0] : [0, 0]
  );
  const scale = useTransform(
    smooth,
    [0, 0.25],
    variant === "zoom" ? [0.92, 1] : [0.98, 1]
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, x, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
