"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface AnimatedCounterProps {
  readonly value: number;
  readonly suffix?: string;
}

const numberFormatter = new Intl.NumberFormat("en-US");

export function AnimatedCounter({ value, suffix = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const shouldReduceMotion = useReducedMotion();
  const [current, setCurrent] = useState<number>(value);

  useEffect(() => {
    if (shouldReduceMotion || !isInView) {
      setCurrent(value);
      return;
    }

    let startTimestamp: number | null = null;
    const durationMs = 1100;
    let frameId = 0;

    const step = (timestamp: number) => {
      if (startTimestamp === null) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * value));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    setCurrent(0);
    frameId = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, shouldReduceMotion, value]);

  return (
    <span
      ref={ref}
      aria-label={`${numberFormatter.format(value)}${suffix}`}
      className="tabular-nums"
    >
      <span aria-hidden="true">
        {numberFormatter.format(current)}
        {suffix}
      </span>
    </span>
  );
}
