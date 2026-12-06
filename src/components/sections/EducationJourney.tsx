"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Compass, GraduationCap, MapPin } from "lucide-react";
import type { PortfolioData } from "@/data/portfolio";
import { AURORA_HEX } from "@/components/ui/AuroraHelpers";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface EducationJourneyProps {
  readonly education: PortfolioData["education"];
}

// Quadratic composite route from Cipaku (150, 390) -> SMPN 10 (305, 255) -> SMK Wikrama (485, 130)
function sampleRoutePoint(t: number): { x: number; y: number; angleDeg: number } {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped <= 0.5) {
    const u = clamped * 2;
    const p0 = { x: 150, y: 390 };
    const p1 = { x: 195, y: 270 };
    const p2 = { x: 305, y: 255 };
    const inv = 1 - u;
    const x = inv * inv * p0.x + 2 * inv * u * p1.x + u * u * p2.x;
    const y = inv * inv * p0.y + 2 * inv * u * p1.y + u * u * p2.y;
    const dx = 2 * inv * (p1.x - p0.x) + 2 * u * (p2.x - p1.x);
    const dy = 2 * inv * (p1.y - p0.y) + 2 * u * (p2.y - p1.y);
    return { x, y, angleDeg: (Math.atan2(dy, dx) * 180) / Math.PI };
  }
  const u = (clamped - 0.5) * 2;
  const p0 = { x: 305, y: 255 };
  const p1 = { x: 405, y: 230 };
  const p2 = { x: 485, y: 130 };
  const inv = 1 - u;
  const x = inv * inv * p0.x + 2 * inv * u * p1.x + u * u * p2.x;
  const y = inv * inv * p0.y + 2 * inv * u * p1.y + u * u * p2.y;
  const dx = 2 * inv * (p1.x - p0.x) + 2 * u * (p2.x - p1.x);
  const dy = 2 * inv * (p1.y - p0.y) + 2 * u * (p2.y - p1.y);
  return { x, y, angleDeg: (Math.atan2(dy, dx) * 180) / Math.PI };
}

const CHRONO_YEAR_BADGE = ["2025 – 2028", "2022 – 2025", "2016 – 2022"] as const;

export function EducationJourney({ education }: EducationJourneyProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  // Chronological journey as you scroll: 0 = Cipaku (start) -> 1 = SMPN 10 -> 2 = SMK Wikrama (now)
  const orderedChrono = [...education.stops].reverse();

  const [chronoIdx, setChronoIdx] = useState<number>(orderedChrono.length - 1);
  const [kmFlown, setKmFlown] = useState<string>("8.4");
  const [planePose, setPlanePose] = useState(() => sampleRoutePoint(1));

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  const pathLength = useTransform(smoothProgress, [0.04, 0.92], [0.05, 1]);
  const mapPanX = useTransform(smoothProgress, [0, 0.5, 1], [32, 0, -28]);
  const mapPanY = useTransform(smoothProgress, [0, 0.5, 1], [-24, 6, 24]);
  const mapZoom = useTransform(smoothProgress, [0, 0.5, 1], [1.0, 1.12, 1.04]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    return smoothProgress.on("change", (v) => {
      const routeT = Math.max(0, Math.min(1, (v - 0.04) / 0.88));
      if (routeT < 0.34) {
        setChronoIdx(0);
      } else if (routeT < 0.7) {
        setChronoIdx(1);
      } else {
        setChronoIdx(2);
      }
      setKmFlown((routeT * 8.4).toFixed(1));
      setPlanePose(sampleRoutePoint(routeT));
    });
  }, [shouldReduceMotion, smoothProgress]);

  const currentStop =
    orderedChrono[chronoIdx] ?? orderedChrono[orderedChrono.length - 1];

  const jumpToChrono = (idx: number) => {
    setChronoIdx(idx);
    const t = idx === 0 ? 0.08 : idx === 1 ? 0.5 : 1;
    setKmFlown((t * 8.4).toFixed(1));
    setPlanePose(sampleRoutePoint(t));
  };

  return (
    <section
      id="education"
      className="relative bg-[#D6E4F3] dark:bg-[#081830] py-20 sm:py-24 lg:py-0"
    >
      {/* Desktop Full-Bleed Cartographic Sticky Stage (>=1024px) */}
      <div ref={sectionRef} className="hidden lg:block relative h-[330vh]">
        <div className="sticky top-[80px] h-[calc(100dvh-80px)] w-full overflow-hidden">
          {/* Top-Right Skip Pill Matching Reference */}
          <a
            href={education.skipHref}
            className="absolute right-10 top-6 z-30 inline-flex min-h-[42px] items-center gap-2 rounded-full border-[2.5px] border-[#02122F] bg-white px-5 py-2 font-display text-xs font-extrabold text-[#02122F] shadow-[4px_4px_0_#9B7BFF] transition-transform duration-150 hover:-translate-y-0.5"
          >
            <span>Skip the flight</span>
            <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
          </a>

          <div className="mx-auto grid h-full max-w-[1360px] grid-cols-[0.88fr_1.22fr] items-center pl-8 xl:pl-20">
            {/* Left Narrative Column Matching step_24_shot_1_d1440_edu_top.png */}
            <div className="relative z-20 flex h-full flex-col justify-between py-8 pr-6">
              {/* Giant Tabular Live Counter */}
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-5xl xl:text-6xl font-black tracking-tight tabular-nums text-[#02122F] dark:text-[#F5ECDD]">
                    {kmFlown}
                  </span>
                  <span className="font-display text-sm font-bold text-[#41607D] dark:text-[#8BA3C5]">
                    km across Bogor
                  </span>
                </div>

                {/* Interactive Stop Stepper Pills */}
                <div
                  role="tablist"
                  aria-label="Bogor education stops"
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {orderedChrono.map((stop, idx) => {
                    const isSelected = idx === chronoIdx;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => jumpToChrono(idx)}
                        className={`cursor-pointer rounded-full border-2 border-[#02122F] px-3.5 py-1 font-display text-xs font-extrabold transition-transform duration-150 ${
                          isSelected
                            ? "bg-[#3DFFA2] text-[#02122F] shadow-[3px_3px_0_#FF4FD8] -translate-y-0.5"
                            : "bg-white/85 text-[#02122F] hover:bg-white"
                        }`}
                      >
                        0{idx + 1} · {stop.institution}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Active School Panel with Stroked Year Watermark */}
              {currentStop ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStop.id}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, y: 24 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion ? undefined : { opacity: 0, y: -20 }
                    }
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="relative my-auto py-4"
                  >
                    {/* Circular School Crest / Campus Avatar */}
                    <div className="mb-4 flex items-center gap-3">
                      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-[3px] border-[#9B7BFF] bg-white shadow-[0_6px_18px_rgba(2,18,47,0.14)]">
                        {currentStop.coverImage ? (
                          <Image
                            src={currentStop.coverImage}
                            alt={currentStop.institution}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        ) : (
                          <GraduationCap
                            aria-hidden="true"
                            className="h-6 w-6 text-[#02122F]"
                          />
                        )}
                      </div>
                      <span className="font-display text-xs font-bold uppercase tracking-wider text-[#41607D] dark:text-[#A6BDDB]">
                        {currentStop.location}
                      </span>
                    </div>

                    {/* Giant Stroked Year Watermark Behind School Name */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none font-display text-5xl xl:text-6xl font-black tracking-tight text-transparent -mb-5 -rotate-3"
                      style={{
                        WebkitTextStroke: "2px rgba(73, 108, 152, 0.25)",
                      }}
                    >
                      {CHRONO_YEAR_BADGE[2 - chronoIdx] ?? currentStop.period}
                    </div>

                    <h3 className="relative z-10 font-display text-2xl xl:text-3xl font-extrabold tracking-tight text-[#02122F] dark:text-white">
                      {currentStop.institution}
                    </h3>
                    <p className="mt-1 font-display text-sm font-bold text-[#007D8C] dark:text-[#2EF2E0]">
                      {currentStop.program} · {currentStop.period}
                    </p>

                    <p className="mt-3 max-w-md text-[0.92rem] leading-relaxed text-[#35516E] dark:text-[#C4D7EC]">
                      {currentStop.summary}
                    </p>

                    {/* Diamond Tags Matching Reference */}
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                      {currentStop.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#35516E] dark:text-[#B8D0EA]"
                        >
                          <span
                            aria-hidden="true"
                            className="inline-block h-2 w-2 rotate-45 border border-[#02122F] bg-[#9B7BFF]"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              ) : null}

              <p className="inline-flex items-center gap-2 font-display text-xs font-bold text-[#41607D] dark:text-[#8BA3C5]">
                <Compass aria-hidden="true" className="h-4 w-4 text-[#007D8C] dark:text-[#3DFFA2]" />
                <span>Scroll or click any campus pin on the Bogor map</span>
              </p>
            </div>

            {/* Right Illustrated Neo-Brutalist Cartographic Atlas with Scroll Camera Zoom */}
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { x: mapPanX, y: mapPanY, scale: mapZoom }
              }
              className="relative h-full w-full flex items-center justify-center"
            >
              <svg
                viewBox="0 0 680 540"
                aria-label="Illustrated neo-brutalist Bogor academic flight map"
                className="h-[94%] w-full overflow-visible drop-shadow-[0_14px_32px_rgba(2,18,47,0.08)]"
              >
                <defs>
                  <pattern
                    id="stippleDots"
                    width="12"
                    height="12"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1" fill="rgba(2,18,47,0.14)" />
                  </pattern>
                </defs>

                {/* Faint Latitude / Longitude Grid */}
                {[90, 190, 290, 390, 480].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="10"
                    y1={y}
                    x2="660"
                    y2={y}
                    stroke="rgba(65,96,125,0.14)"
                    strokeWidth="1"
                  />
                ))}
                {[120, 260, 400, 540].map((x) => (
                  <line
                    key={`lon-${x}`}
                    x1={x}
                    y1="20"
                    x2={x}
                    y2="520"
                    stroke="rgba(65,96,125,0.14)"
                    strokeWidth="1"
                  />
                ))}

                {/* Landmass Drop Shadow */}
                <path
                  d="M72,438 L108,320 L185,268 L235,175 L355,112 L462,64 L586,92 L624,205 L560,312 L495,365 L370,432 L215,478 Z"
                  transform="translate(8 9)"
                  fill="rgba(73,104,142,0.28)"
                />

                {/* Main Bogor / West Java Illustrated White Landmass */}
                <path
                  d="M72,438 L108,320 L185,268 L235,175 L355,112 L462,64 L586,92 L624,205 L560,312 L495,365 L370,432 L215,478 Z"
                  fill="#FFFFFF"
                  stroke="#02122F"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M72,438 L108,320 L185,268 L235,175 L355,112 L462,64 L586,92 L624,205 L560,312 L495,365 L370,432 L215,478 Z"
                  fill="url(#stippleDots)"
                />

                {/* Secondary Highland Island Polygon (Puncak / Pangrango Ridge) */}
                <path
                  d="M455,392 L548,348 L638,376 L615,468 L492,476 Z"
                  transform="translate(6 7)"
                  fill="rgba(73,104,142,0.25)"
                />
                <path
                  d="M455,392 L548,348 L638,376 L615,468 L492,476 Z"
                  fill="#FFFFFF"
                  stroke="#02122F"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* Ciliwung & Cisadane Stylized River Curves */}
                <path
                  d="M525,442 C465,375 415,285 305,255 C235,236 168,185 125,110"
                  fill="none"
                  stroke="#A9C6E0"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Cute Illustrated Mountain Triangles (Salak & Pangrango) */}
                {[
                  { x: 132, y: 425 },
                  { x: 162, y: 442 },
                  { x: 525, y: 185 },
                  { x: 558, y: 205 },
                  { x: 538, y: 418 },
                  { x: 575, y: 428 },
                  { x: 382, y: 158 },
                ].map((m, idx) => (
                  <polygon
                    key={idx}
                    points={`${m.x},${m.y - 16} ${m.x + 12},${m.y + 4} ${m.x - 12},${m.y + 4}`}
                    fill="#9BB5D3"
                    stroke="#02122F"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                ))}

                {/* Cartographic Sea / Region Italic Labels */}
                <text
                  x="88"
                  y="218"
                  fill="#5A7796"
                  fontSize="12"
                  fontStyle="italic"
                  fontWeight="600"
                >
                  Cisadane Valley
                </text>
                <text
                  x="505"
                  y="456"
                  fill="#5A7796"
                  fontSize="12"
                  fontStyle="italic"
                  fontWeight="600"
                >
                  Mt. Pangrango Foothills
                </text>

                {/* Base Dashed Flight Trajectory */}
                <path
                  d="M150,390 Q195,270 305,255 Q405,230 485,130"
                  fill="none"
                  stroke="#495870"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />

                {/* Active Aurora Scrubbed Flight Arc */}
                <motion.path
                  d="M150,390 Q195,270 305,255 Q405,230 485,130"
                  fill="none"
                  stroke="#00A86B"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  style={shouldReduceMotion ? undefined : { pathLength }}
                />

                {/* 3 Clickable Neo-Brutalist Campus Callout Pins */}
                {[
                  {
                    idx: 0,
                    label: "SDN Cipaku Perumda",
                    x: 150,
                    y: 390,
                    accent: "#FF4FD8",
                  },
                  {
                    idx: 1,
                    label: "SMPN 10 Bogor",
                    x: 305,
                    y: 255,
                    accent: "#2EF2E0",
                  },
                  {
                    idx: 2,
                    label: "SMK Wikrama Bogor",
                    x: 485,
                    y: 130,
                    accent: "#3DFFA2",
                  },
                ].map((pin) => {
                  const active = chronoIdx === pin.idx;
                  return (
                    <g
                      key={pin.label}
                      onClick={() => jumpToChrono(pin.idx)}
                      className="cursor-pointer"
                    >
                      {active ? (
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r="20"
                          fill={pin.accent}
                          opacity="0.32"
                        />
                      ) : null}
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={active ? 9 : 7}
                        fill={pin.accent}
                        stroke="#02122F"
                        strokeWidth="3"
                      />
                      {/* Vertical stem */}
                      <line
                        x1={pin.x}
                        y1={pin.y - 9}
                        x2={pin.x}
                        y2={pin.y - 26}
                        stroke="#02122F"
                        strokeWidth="3"
                      />
                      {/* Offset shadow rect */}
                      <rect
                        x={pin.x - 74}
                        y={pin.y - 55}
                        width="154"
                        height="30"
                        rx="9"
                        fill={pin.accent}
                      />
                      {/* Main callout pill */}
                      <rect
                        x={pin.x - 78}
                        y={pin.y - 59}
                        width="154"
                        height="30"
                        rx="9"
                        fill={active ? "#3DFFA2" : "#FFFFFF"}
                        stroke="#02122F"
                        strokeWidth="2.8"
                      />
                      <text
                        x={pin.x - 1}
                        y={pin.y - 40}
                        textAnchor="middle"
                        fill="#02122F"
                        fontSize="11.5"
                        fontWeight="800"
                      >
                        {pin.label}
                      </text>
                    </g>
                  );
                })}

                {/* Animated Paper Glider / Airplane Flying Along Tangent */}
                <g
                  transform={`translate(${planePose.x} ${planePose.y}) rotate(${planePose.angleDeg})`}
                >
                  <polygon
                    points="16,0 -11,-10 -6,0 -11,10"
                    fill="#FF4FD8"
                    stroke="#02122F"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <polygon points="16,0 -6,0 -11,10" fill="#2EF2E0" opacity="0.7" />
                </g>

                {/* Drifting Neo-Brutalist Cartoon Clouds */}
                <motion.g
                  animate={shouldReduceMotion ? undefined : { x: [0, 22, 0] }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <path
                    d="M65,132 H148 C156,132 160,122 152,118 C150,106 134,104 128,112 C122,98 98,98 93,114 C82,112 72,120 65,132 Z"
                    fill="#FFFFFF"
                    stroke="#02122F"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </motion.g>

                <motion.g
                  animate={shouldReduceMotion ? undefined : { x: [0, -20, 0] }}
                  transition={{
                    duration: 9.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <path
                    d="M362,336 H440 C448,336 452,326 444,322 C442,311 426,309 420,316 C414,303 392,303 387,318 C377,316 368,324 362,336 Z"
                    fill="#FFFFFF"
                    stroke="#02122F"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </motion.g>
              </svg>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (<1024px) Interactive Route Header + Chronological Cards */}
      <div className="portfolio-container lg:hidden">
        <SectionHeading
          watermark={education.watermark}
          title={education.title}
          subtitle={education.subtitle}
        />

        {/* Compact Mobile Illustrated Route Strip */}
        <div className="mb-7 overflow-hidden rounded-3xl border-[3px] border-[#02122F] bg-white p-4 shadow-[6px_6px_0_#9B7BFF]">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#02122F]">
            <span>SDN Cipaku</span>
            <span>→ SMPN 10</span>
            <span className="rounded-full border border-[#02122F] bg-[#3DFFA2] px-2.5 py-0.5">
              SMK Wikrama (8.4 km)
            </span>
          </div>
          <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-[#02122F] bg-[#E7EFF8]">
            <div className="h-full w-full bg-gradient-to-r from-[#FF4FD8] via-[#2EF2E0] to-[#3DFFA2]" />
          </div>
        </div>

        <div className="space-y-6">
          {education.stops.map((stop) => {
            const accentHex = AURORA_HEX[stop.accent];
            return (
              <article
                key={stop.id}
                style={{ boxShadow: `7px 7px 0 ${accentHex}` }}
                className="rounded-3xl border-[3px] border-[#02122F] bg-[var(--surface-elevated)] p-5 sm:p-6"
              >
                {stop.coverImage ? (
                  <div className="relative mb-4 h-32 w-full overflow-hidden rounded-2xl border-2 border-[#02122F]">
                    <Image
                      src={stop.coverImage}
                      alt={`${stop.institution} campus banner`}
                      fill
                      sizes="(max-width: 768px) 100vw, 680px"
                      className="object-cover"
                    />
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: accentHex }}
                    className="inline-flex rounded-full border-2 border-[#02122F] px-3 py-0.5 font-display text-xs font-extrabold text-[#02122F] shadow-[2px_2px_0_#02122F]"
                  >
                    {stop.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)]">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                    {stop.location}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl sm:text-2xl font-extrabold text-[var(--text)]">
                  {stop.institution}
                </h3>
                <p className="font-display text-sm font-bold text-[#007D8C] dark:text-[#2EF2E0]">
                  {stop.program}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {stop.summary}
                </p>

                <ul className="mt-3.5 flex flex-wrap gap-2">
                  {stop.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text)]"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 rotate-45 border border-[#02122F] bg-[#9B7BFF]"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
