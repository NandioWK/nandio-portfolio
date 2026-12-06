"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export function ScrollThermometer() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.3,
  });

  const activeProgress = shouldReduceMotion ? scrollYProgress : smoothProgress;
  const mercuryScaleY = useTransform(activeProgress, [0, 1], [1, 0.14]);
  const [celsius, setCelsius] = useState(31);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const nextTemp = Math.round(31 - v * 39); // 31°C at top -> -8°C at footer
      setCelsius(nextTemp);
    });
  }, [scrollYProgress]);

  const isSubZero = celsius <= 0;

  return (
    <>
      {/* Below 1280px: Top 5px Aurora Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[5px] xl:hidden"
      >
        <motion.div
          style={{ scaleX: activeProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#3DFFA2] via-[#2EF2E0] to-[#FF4FD8]"
        />
      </div>

      {/* Desktop >=1280px: Fixed Right-Edge Winter Scroll Thermometer */}
      <aside
        aria-label={`Scroll depth temperature ${celsius} degrees Celsius`}
        className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2.5 xl:flex"
      >
        <div className="rounded-xl border-2 border-[#02122F] bg-[#FFFDF8] px-2.5 py-1 font-display text-xs font-extrabold tabular-nums text-[#02122F] shadow-[3px_3px_0_#FF4FD8]">
          {celsius}°C
        </div>

        <div className="relative flex flex-col items-center">
          {/* Glass Tube */}
          <div className="relative h-40 w-3.5 overflow-hidden rounded-t-full border-2 border-white/85 bg-[#0A1933]/40 backdrop-blur-sm shadow-[0_4px_14px_rgba(2,18,47,0.22)]">
            {/* Tick marks */}
            <div className="pointer-events-none absolute inset-x-0 top-4 z-10 flex flex-col gap-5 px-0.5">
              {[0, 1, 2, 3, 4].map((tick) => (
                <span
                  key={tick}
                  className="block h-[1.5px] w-1.5 bg-white/55"
                />
              ))}
            </div>

            {/* Mercury Column */}
            <motion.div
              style={{ scaleY: mercuryScaleY }}
              className={`absolute inset-x-0.5 bottom-0 top-1.5 origin-bottom rounded-t-full transition-colors duration-300 ${
                isSubZero
                  ? "bg-gradient-to-t from-[#2EF2E0] to-[#3DFFA2]"
                  : "bg-gradient-to-t from-[#E59D6B] to-[#F3B98B]"
              }`}
            />
          </div>

          {/* Thermometer Bulb */}
          <div
            className={`-mt-1.5 h-7 w-7 rounded-full border-2 border-white/90 shadow-[0_6px_16px_rgba(2,18,47,0.28)] transition-colors duration-300 ${
              isSubZero ? "bg-[#2EF2E0]" : "bg-[#E59D6B]"
            }`}
          />
        </div>
      </aside>
    </>
  );
}
