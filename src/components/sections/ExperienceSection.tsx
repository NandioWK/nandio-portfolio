"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ChevronDown, Radio } from "lucide-react";
import type { PortfolioData } from "@/data/portfolio";
import { AURORA_HEX, CHIP_ROTATIONS } from "@/components/ui/AuroraHelpers";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollScrubReveal } from "@/components/ui/ScrollScrubReveal";
import { TiltCard } from "@/components/ui/TiltCard";

interface ExperienceSectionProps {
  readonly experience: PortfolioData["experience"];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [openLogIds, setOpenLogIds] = useState<Record<string, boolean>>({});

  const toggleLog = (id: string) => {
    setOpenLogIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[var(--bg2)] py-20 sm:py-28"
    >
      {/* Left-Edge Architectural Vertical Ruler Motif (Matching step_12_shot_2_d1440_experience.png) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-3 hidden w-6 border-r border-[#02122F]/15 dark:border-white/15 md:flex flex-col justify-between py-8"
      >
        {Array.from({ length: 22 }, (_, i) => (
          <span
            key={i}
            className={`ml-auto block h-[1.5px] bg-[#02122F]/20 dark:bg-white/20 ${
              i % 3 === 0 ? "w-4" : "w-2"
            }`}
          />
        ))}
      </div>

      <div className="portfolio-container">
        <SectionHeading
          watermark={experience.watermark}
          title={experience.title}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10">
          {experience.items.map((item, cardIdx) => {
            const accentHex = AURORA_HEX[item.accent];
            const isOpen = Boolean(openLogIds[item.id]);
            const tiltClass =
              cardIdx % 2 === 0
                ? "lg:-rotate-[0.8deg]"
                : "lg:rotate-[0.8deg]";

            return (
              <ScrollScrubReveal
                key={item.id}
                variant={cardIdx % 2 === 0 ? "left" : "right"}
              >
                <div className={`relative pt-6 ${tiltClass} transition-transform duration-200 hover:rotate-0`}>
                  {/* Rooftop Telemetry Antenna Motif with Pulsing Live Signal */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-8 top-0 z-20 flex flex-col items-center"
                  >
                    {!shouldReduceMotion ? (
                      <span
                        style={{ backgroundColor: accentHex }}
                        className="absolute right-0.5 top-0 h-3 w-3 rounded-full animate-ping opacity-60"
                      />
                    ) : null}
                    <svg viewBox="0 0 42 30" className="h-7 w-10">
                      <line
                        x1="21"
                        y1="28"
                        x2="21"
                        y2="12"
                        stroke="#02122F"
                        strokeWidth="3"
                      />
                      <line
                        x1="21"
                        y1="14"
                        x2="10"
                        y2="6"
                        stroke="#02122F"
                        strokeWidth="2.5"
                      />
                      <line
                        x1="21"
                        y1="14"
                        x2="33"
                        y2="5"
                        stroke="#02122F"
                        strokeWidth="2.5"
                      />
                      <circle
                        cx="10"
                        cy="6"
                        r="4"
                        fill={accentHex}
                        stroke="#02122F"
                        strokeWidth="2"
                      />
                      <circle
                        cx="33"
                        cy="5"
                        r="4"
                        fill="#FF4FD8"
                        stroke="#02122F"
                        strokeWidth="2"
                      />
                    </svg>
                    <div className="h-2 w-12 rounded-t-md bg-white border-2 border-b-0 border-[#02122F]" />
                  </div>

                  {/* Field-Station Card Panel with 3D Cursor Tilt */}
                  <TiltCard maxTilt={3.5}>
                    <article
                      style={{ boxShadow: `8px 8px 0 ${accentHex}` }}
                      className="rounded-3xl border-[3.5px] border-[#02122F] bg-[var(--surface-elevated)] p-6 sm:p-7"
                    >
                    {/* Organization + Period Pill Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-display text-xs sm:text-sm font-bold text-[var(--text-muted)]">
                        <Radio
                          aria-hidden="true"
                          style={{ color: accentHex }}
                          className="h-4 w-4"
                        />
                        <span>{item.organization}</span>
                      </span>

                      <span
                        style={{ backgroundColor: accentHex }}
                        className="inline-flex rounded-full border-2 border-[#02122F] px-3 py-0.5 font-display text-xs font-extrabold text-[#02122F] shadow-[2px_2px_0_#02122F]"
                      >
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-[1.35rem] font-extrabold leading-snug text-[var(--text)]">
                      {item.role}
                    </h3>

                    {/* 3 Dark Metric Tiles Matching Reference */}
                    <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
                      {item.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-2xl border-2 border-[#02122F] bg-[#07152B] p-3 text-white transition-transform duration-150 hover:-translate-y-1"
                        >
                          <p
                            style={{ color: accentHex }}
                            className="font-display text-lg sm:text-2xl font-black tracking-tight tabular-nums"
                          >
                            {metric.value}
                          </p>
                          <p className="mt-1 text-[0.68rem] sm:text-xs leading-snug text-[#B8CDE4]">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.summary}
                    </p>

                    {/* Rotated Aurora Chips */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag, idx) => {
                        const chipPalette = [
                          "#2EF2E0",
                          "#3DFFA2",
                          "#FF4FD8",
                        ] as const;
                        return (
                          <span
                            key={tag}
                            translate="no"
                            style={{
                              backgroundColor:
                                chipPalette[idx % chipPalette.length] ??
                                "#2EF2E0",
                              transform: `rotate(${
                                CHIP_ROTATIONS[idx % CHIP_ROTATIONS.length]
                              }deg)`,
                            }}
                            className="inline-block rounded-full border-2 border-[#02122F] px-3 py-0.5 font-display text-xs font-extrabold text-[#02122F] shadow-[2px_2px_0_#02122F]"
                          >
                            {tag}
                          </span>
                        );
                      })}
                    </div>

                    {/* Dashed Divider + Interactive "Full log" Accordion */}
                    <div className="mt-5 border-t-2 border-dashed border-[var(--border-accent)] pt-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleLog(item.id)}
                        style={{
                          borderColor: accentHex,
                          touchAction: "manipulation",
                        }}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border-2 bg-[var(--bg)] px-4 py-1.5 font-display text-xs font-extrabold text-[var(--text)] transition-transform duration-150 hover:-translate-y-0.5"
                      >
                        <span>{isOpen ? "Close log" : "Full log"}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.ul
                            initial={
                              shouldReduceMotion
                                ? false
                                : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: "auto" }}
                            exit={
                              shouldReduceMotion
                                ? undefined
                                : { opacity: 0, height: 0 }
                            }
                            transition={{ duration: 0.25 }}
                            className="mt-4 space-y-2.5 overflow-hidden"
                          >
                            {item.logEntries.map((entry) => (
                              <li
                                key={entry}
                                className="flex items-start gap-2 text-xs sm:text-[0.84rem] leading-relaxed text-[var(--text)]"
                              >
                                <CheckCircle2
                                  aria-hidden="true"
                                  style={{ color: accentHex }}
                                  className="mt-0.5 h-4 w-4 shrink-0"
                                />
                                <span>{entry}</span>
                              </li>
                            ))}
                          </motion.ul>
                        ) : null}
                      </AnimatePresence>
                    </div>
                    </article>
                  </TiltCard>
                </div>
              </ScrollScrubReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
