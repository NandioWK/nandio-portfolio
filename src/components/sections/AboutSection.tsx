"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { GraduationCap, MapPin, Snowflake, Sparkles } from "lucide-react";
import type { PortfolioData, TechBrick } from "@/data/portfolio";
import { AURORA_HEX, CHIP_ROTATIONS } from "@/components/ui/AuroraHelpers";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollScrubReveal } from "@/components/ui/ScrollScrubReveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { TechIcon } from "@/components/ui/TechIcon";
import { IceCrystalCanvas } from "@/components/interactive/IceCrystalCanvas";
import { AnimatedCounter } from "@/components/interactive/AnimatedCounter";

interface AboutSectionProps {
  readonly about: PortfolioData["about"];
}

const HIGHLIGHT_CLASSES = {
  green:
    "font-semibold text-[var(--text)] underline decoration-[#00A86B] dark:decoration-[#3DFFA2] decoration-[3px] underline-offset-4",
  pink: "font-semibold text-[var(--text)] underline decoration-[#FF4FD8] decoration-[3px] underline-offset-4",
  teal: "font-semibold text-[var(--text)] underline decoration-[#0096A8] dark:decoration-[#2EF2E0] decoration-[3px] underline-offset-4",
} as const;

const SKILL_PROOF: Record<string, string> = {
  laravel: "Active full-stack backend focus in SMK Wikrama PPLG (LinkedIn)",
  php: "Used alongside Laravel for server-side web systems (LinkedIn)",
  javascript: "Powers interactive DOM apps, Calculator & Panglipur Silat portal",
  react: "Verified via Dicoding Indonesia DevCoach 210: React certificate",
  html5: "Semantic HTML foundations — freeCodeCamp RWD & CODEPOLITAN certified",
  css3: "Responsive CSS Grid & Flexbox — freeCodeCamp RWD certified",
  svelte: "Built Svelte Todo App project — CODEPOLITAN certified",
  jquery: "Certified via CODEPOLITAN Basic jQuery module",
  database: "Top LinkedIn skill applied in CRUD & STS school systems",
  figma: "Designed AI Chatbot Mobile Startup UI/UX interactive prototype",
  git: "Version control workflow — CODEPOLITAN Git for Beginners certified",
  github: "Hosts 8+ public repositories at github.com/NandioWK",
  uiux: "Top LinkedIn skill — mobile prototyping & responsive interfaces",
  cybersecurity: "Digital Talent Scholarship (Komdigi) — Ethical Hacking & Digital Defense 101",
};

const PYRAMID_ROWS = [1, 2, 3, 4, 5] as const;

function PillGlyph({ index }: { readonly index: number }) {
  if (index === 0)
    return <GraduationCap aria-hidden="true" className="h-3.5 w-3.5" />;
  if (index === 1)
    return <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />;
  return <MapPin aria-hidden="true" className="h-3.5 w-3.5" />;
}

function ScrubBrickCard({
  brick,
  orderIndex,
  scrollProgress,
  reduceMotion,
  isSelected,
  onSelect,
}: {
  readonly brick: TechBrick;
  readonly orderIndex: number;
  readonly scrollProgress: MotionValue<number>;
  readonly reduceMotion: boolean;
  readonly isSelected: boolean;
  readonly onSelect: () => void;
}) {
  const accentHex = AURORA_HEX[brick.accent];
  const start = Math.min(0.68, orderIndex * 0.042);
  const end = Math.min(0.96, start + 0.24);
  const initialSpin = orderIndex % 2 === 0 ? -16 : 16;

  const y = useTransform(scrollProgress, [start, end], [-92, 0]);
  const rotate = useTransform(scrollProgress, [start, end], [initialSpin, 0]);
  const opacity = useTransform(scrollProgress, [start, end], [0.15, 1]);

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      style={
        reduceMotion
          ? { boxShadow: `5px 5px 0 ${accentHex}` }
          : { y, rotate, opacity, boxShadow: `5px 5px 0 ${accentHex}` }
      }
      whileHover={reduceMotion ? undefined : { y: -6, scale: 1.05 }}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      className={`flex min-w-0 sm:min-w-[182px] cursor-pointer items-center gap-3 rounded-2xl border-[3px] border-[#02122F] px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-left transition-colors duration-150 ${
        isSelected
          ? "bg-[#3DFFA2]/25 dark:bg-[#3DFFA2]/20"
          : "bg-[var(--surface-elevated)]"
      }`}
    >
      <span
        style={{ backgroundColor: accentHex }}
        className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#02122F] text-[#02122F]"
      >
        <TechIcon iconKey={brick.iconKey} className="h-4 w-4 sm:h-5 sm:w-5" />
      </span>
      <div className="min-w-0">
        <span
          translate="no"
          className="block truncate font-display text-sm sm:text-[0.98rem] font-extrabold text-[var(--text)]"
        >
          {brick.name}
        </span>
        <span className="block truncate text-[0.7rem] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {brick.category}
        </span>
      </div>
    </motion.button>
  );
}

export function AboutSection({ about }: AboutSectionProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const wallRef = useRef<HTMLDivElement>(null);
  const [selectedBrickId, setSelectedBrickId] = useState<string | null>(null);
  const [stamped, setStamped] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wallRef,
    offset: ["start 92%", "center 46%"],
  });

  const smoothWallProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
  });

  const selectedBrick = about.techBricks.find((b) => b.id === selectedBrickId);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--bg)] py-20 sm:py-28"
    >
      <div className="portfolio-container">
        <SectionHeading watermark={about.watermark} title={about.title} />

        {/* Top Grid: 3D Tilt Air-Mail Postcard + Interactive 360° 3D Ice Crystal */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.38fr_0.92fr]">
          <ScrollScrubReveal variant="left">
            <TiltCard maxTilt={4}>
              <article className="postcard-frame relative -rotate-[0.8deg] rounded-3xl p-6 pt-8 sm:p-8 sm:pt-9 md:p-9 md:pt-10 transition-transform duration-300 hover:rotate-0">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <h3 className="max-w-md font-display text-xl sm:text-[1.65rem] font-extrabold leading-snug tracking-tight text-[var(--text)] text-balance">
                    {about.postcardHeading}
                  </h3>

                  {/* Interactive Perforated Scalloped Green Air-Mail Postage Stamp */}
                  <motion.button
                    type="button"
                    onClick={() => setStamped((prev) => !prev)}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08, rotate: 6 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                    aria-label="Toggle air-mail postmark"
                    title="Click to postmark!"
                    className="shrink-0 rotate-3 cursor-pointer rounded-lg border-2 border-dashed border-[#02122F] bg-[#5CE1B8] px-3 py-2 text-center font-display text-[0.65rem] font-black uppercase leading-tight tracking-wider text-[#02122F] shadow-[3px_3px_0_#02122F]"
                  >
                    <Snowflake className="mx-auto mb-0.5 h-4 w-4 text-[#02122F]" />
                    <span className="block">
                      {stamped ? "POSTMARKED" : about.stampBottom}
                    </span>
                    <span className="block border-t border-[#02122F]/35 pt-0.5 text-[0.58rem]">
                      {about.stampTop}
                    </span>
                  </motion.button>
                </div>

                <div className="space-y-4 text-[0.93rem] sm:text-[0.97rem] leading-[1.7] text-[var(--text-muted)]">
                  {about.paragraphs.map((para) => (
                    <p key={para.id}>
                      {para.segments.map((seg, i) =>
                        seg.highlight ? (
                          <span
                            key={i}
                            className={HIGHLIGHT_CLASSES[seg.highlight]}
                          >
                            {seg.text}
                          </span>
                        ) : (
                          <span key={i}>{seg.text}</span>
                        )
                      )}
                    </p>
                  ))}
                </div>

                <div className="mt-6 border-t-2 border-dashed border-[var(--border-accent)] pt-5">
                  <div className="flex flex-wrap gap-2.5">
                    {about.quickPills.map((pill, idx) => (
                      <span
                        key={pill.label}
                        style={{
                          backgroundColor: AURORA_HEX[pill.accent],
                          transform: `rotate(${
                            CHIP_ROTATIONS[idx % CHIP_ROTATIONS.length]
                          }deg)`,
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#02122F] px-3.5 py-1 font-display text-xs font-extrabold text-[#02122F] shadow-[2px_2px_0_#02122F] transition-transform duration-150 hover:scale-105"
                      >
                        <PillGlyph index={idx} />
                        {pill.label}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </TiltCard>
          </ScrollScrubReveal>

          <ScrollScrubReveal variant="right">
            <IceCrystalCanvas />
          </ScrollScrubReveal>
        </div>

        {/* Scroll-Scrubbed Falling Ice-Brick Pyramid (14 Verified Skills) */}
        <div ref={wallRef} className="mt-20 sm:mt-24">
          <div className="mb-10 flex items-center gap-4">
            <h3 className="shrink-0 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text)]">
              {about.techStackHeading}
            </h3>
            <span
              aria-hidden="true"
              className="h-0.5 w-full border-b-[3px] border-dashed border-[#0096A8] dark:border-[#2EF2E0]"
            />
          </div>

          <div className="hidden sm:flex flex-col items-center gap-4">
            {PYRAMID_ROWS.map((rowNum) => {
              const bricksInRow = about.techBricks.filter(
                (b) => b.row === rowNum
              );
              return (
                <div
                  key={rowNum}
                  className="flex flex-wrap items-center justify-center gap-4"
                >
                  {bricksInRow.map((brick) => {
                    const globalIdx = about.techBricks.findIndex(
                      (item) => item.id === brick.id
                    );
                    return (
                      <ScrubBrickCard
                        key={brick.id}
                        brick={brick}
                        orderIndex={Math.max(0, globalIdx)}
                        scrollProgress={smoothWallProgress}
                        reduceMotion={shouldReduceMotion}
                        isSelected={selectedBrickId === brick.id}
                        onSelect={() =>
                          setSelectedBrickId((prev) =>
                            prev === brick.id ? null : brick.id
                          )
                        }
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:hidden">
            {about.techBricks.map((brick, idx) => (
              <ScrubBrickCard
                key={brick.id}
                brick={brick}
                orderIndex={idx}
                scrollProgress={smoothWallProgress}
                reduceMotion={shouldReduceMotion}
                isSelected={selectedBrickId === brick.id}
                onSelect={() =>
                  setSelectedBrickId((prev) =>
                    prev === brick.id ? null : brick.id
                  )
                }
              />
            ))}
          </div>

          <AnimatePresence>
            {selectedBrick ? (
              <motion.div
                key={selectedBrick.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
                aria-live="polite"
                className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-between gap-3 rounded-2xl border-[2.5px] border-[#02122F] bg-[#3DFFA2] px-4 py-2.5 font-display text-xs font-extrabold text-[#02122F] shadow-[4px_4px_0_#FF4FD8]"
              >
                <span>
                  {selectedBrick.name}:{" "}
                  {SKILL_PROOF[selectedBrick.id] ?? selectedBrick.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedBrickId(null)}
                  className="cursor-pointer rounded-full border border-[#02122F] bg-white px-2.5 py-0.5 text-[0.7rem]"
                >
                  Close
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Boldly Tilted Neo-Brutalist Snow-Capped Stats Bar */}
        <ScrollScrubReveal variant="rise" className="mt-16 sm:mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {about.stats.map((stat, idx) => {
              const accentHex = AURORA_HEX[stat.accent];
              const cardTints = [
                "bg-[#E3FAF0] dark:bg-[#132B2C]",
                "bg-[#E3F7FA] dark:bg-[#122738]",
                "bg-[#FCE8F6] dark:bg-[#281A33]",
              ] as const;
              const tiltClass =
                idx === 1
                  ? "rotate-[1.8deg] sm:rotate-[2.4deg]"
                  : idx === 2
                  ? "-rotate-[1.8deg] sm:-rotate-[2.8deg]"
                  : "-rotate-[1.5deg] sm:-rotate-[2.5deg]";

              return (
                <motion.div
                  key={stat.id}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { rotate: 0, y: -8, scale: 1.03 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  style={{ boxShadow: `10px 10px 0 #02122F` }}
                  className={`relative overflow-hidden rounded-3xl border-[4px] border-[#02122F] ${
                    cardTints[idx % cardTints.length]
                  } px-6 pt-10 pb-6 ${tiltClass}`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 28"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 top-0 h-6 w-full"
                  >
                    <path
                      d="M0,0 L320,0 L320,14 C290,26 260,8 226,18 C190,28 154,10 116,20 C76,28 38,10 0,18 Z"
                      fill="#FFFFFF"
                    />
                    <path
                      d="M0,18 C38,10 76,28 116,20 C154,10 190,28 226,18 C260,8 290,26 320,14"
                      fill="none"
                      stroke={accentHex}
                      strokeWidth="3"
                    />
                  </svg>

                  <p className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[var(--text)]">
                    <AnimatedCounter
                      value={stat.numericValue}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-1.5 font-display text-base font-extrabold text-[var(--text)]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[var(--text-muted)]">
                    {stat.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </ScrollScrubReveal>
      </div>
    </section>
  );
}
