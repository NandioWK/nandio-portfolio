"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

interface SectionHeadingProps {
  readonly watermark: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly reverseDrift?: boolean;
  readonly lightOnDark?: boolean;
}

export function SectionHeading({
  watermark,
  title,
  subtitle,
  reverseDrift = false,
  lightOnDark = false,
}: SectionHeadingProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  const driftX = useTransform(
    smoothProgress,
    [0, 1],
    reverseDrift ? [110, -110] : [-110, 110]
  );

  const headingY = useTransform(smoothProgress, [0, 0.35], [26, 0]);
  const headingOpacity = useTransform(smoothProgress, [0, 0.22], [0.25, 1]);

  return (
    <div ref={wrapRef} className="relative mb-12 sm:mb-16 pt-4 sm:pt-6">
      {/* Overlapping Giant Stroked Background Watermark (Exact enjuen.vercel.app Placement) */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: driftX }}
        className="giant-word pointer-events-none absolute -top-2 sm:-top-5 left-0 z-0"
      >
        {watermark}
      </motion.div>

      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: headingY, opacity: headingOpacity }
        }
        className="relative z-10 pt-5 sm:pt-8"
      >
        <h2
          className={`section-title-3d ${
            lightOnDark ? "text-white" : "text-[var(--text)]"
          }`}
        >
          {title}
        </h2>
        <span aria-hidden="true" className="section-title-bar" />
        {subtitle ? (
          <p
            className={`mt-4 max-w-2xl text-sm sm:text-base leading-relaxed ${
              lightOnDark ? "text-[#C5D8EE]" : "text-[var(--text-muted)]"
            }`}
          >
            {subtitle}
          </p>
        ) : null}
      </motion.div>
    </div>
  );
}
