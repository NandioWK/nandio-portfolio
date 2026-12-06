"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { PortfolioData } from "@/data/portfolio";
import { RoleTyper } from "@/components/interactive/RoleTyper";
import { Snowglobe } from "@/components/interactive/Snowglobe";
import { HeroAuroraCanvas } from "@/components/interactive/HeroAuroraCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface HeroSectionProps {
  readonly identity: PortfolioData["identity"];
  readonly hero: PortfolioData["hero"];
}

const LETTER_SHADOWS = ["#FF4FD8", "#9B7BFF", "#2EF2E0", "#3DFFA2"] as const;
const LETTER_REST_TILT = [-4.5, 2.5, -2.5, 3.5, -1.5, 2.5] as const;
const LETTER_REST_Y = [-4, 2, 5, 9, 13, 17] as const;

export function HeroSection({ identity, hero }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [poppedIndex, setPoppedIndex] = useState<number | null>(null);
  const letters = identity.firstName.split("");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const globeParallaxY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const heroFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      ref={sectionRef}
      id="home"
      style={{ backgroundImage: "var(--hero-bg)" }}
      className="relative overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-32 lg:min-h-[840px] lg:flex lg:items-center text-white"
    >
      {/* Subtle 36px Arctic Dot Grid */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0"
      />

      {/* Live Flowing Northern-Lights Aurora Canvas */}
      <HeroAuroraCanvas />

      {/* Ambient Floating Frost Moon & Aurora Orbs */}
      <div
        aria-hidden="true"
        className="animate-orb-float pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#8BA3C5]/18 blur-xl"
      />
      <div
        aria-hidden="true"
        style={{ animationDelay: "-4.5s" }}
        className="animate-orb-float pointer-events-none absolute top-24 right-12 h-72 w-72 rounded-full bg-[#9B7BFF]/18 blur-2xl"
      />

      <div className="portfolio-container relative z-10 grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        {/* Left Column on Desktop / Order-2 Below Snowglobe on Mobile */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: textParallaxY, opacity: heroFade }
          }
          className="order-2 lg:order-1 flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-display text-[0.75rem] font-bold uppercase tracking-[0.18em] text-[#A9BEDA]"
          >
            {hero.eyebrow}
          </motion.p>

          {/* Stepped Wave Neo-Brutalist Letters with Interactive Click Spin */}
          <h1
            aria-label={`${identity.firstName}${identity.brandDot}`}
            translate="no"
            className="mt-2 pb-4 font-display text-[clamp(3.35rem,13vw,4.5rem)] sm:text-[clamp(4.4rem,9vw,7.1rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-white select-none"
          >
            <span aria-hidden="true" className="inline-flex items-baseline">
              {letters.map((char, idx) => {
                const shadowColor =
                  LETTER_SHADOWS[idx % LETTER_SHADOWS.length] ?? "#3DFFA2";
                const restRotate = shouldReduceMotion
                  ? 0
                  : LETTER_REST_TILT[idx % LETTER_REST_TILT.length] ?? 0;
                const restY = shouldReduceMotion
                  ? 0
                  : LETTER_REST_Y[idx % LETTER_REST_Y.length] ?? 0;
                const isPopped = poppedIndex === idx;

                return (
                  <motion.span
                    key={`${char}-${idx}`}
                    data-interactive="true"
                    onClick={() => {
                      setPoppedIndex(idx);
                      window.setTimeout(() => setPoppedIndex(null), 500);
                    }}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 36, rotate: -14, scale: 0.8 }
                    }
                    animate={{
                      opacity: 1,
                      y: isPopped ? restY - 18 : restY,
                      rotate: isPopped ? restRotate + 360 : restRotate,
                      scale: isPopped ? 1.18 : 1,
                    }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            y: restY - 14,
                            rotate: 0,
                            scale: 1.14,
                            transition: {
                              type: "spring",
                              stiffness: 520,
                              damping: 14,
                            },
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 18,
                      delay: isPopped ? 0 : 0.08 + idx * 0.055,
                    }}
                    style={{ textShadow: `5px 5px 0 ${shadowColor}` }}
                    className="inline-block cursor-pointer"
                  >
                    {char}
                  </motion.span>
                );
              })}

              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: shouldReduceMotion ? 0 : 18,
                }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.35 }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 15,
                  delay: 0.45,
                }}
                className="ml-0.5 inline-block text-[#3DFFA2]"
              >
                {identity.brandDot}
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="mt-3"
          >
            <RoleTyper roles={hero.typedRoles} />
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-5 max-w-[495px] font-sans text-[0.92rem] sm:text-[1.04rem] leading-[1.78] text-[#F5ECDD]/90"
          >
            {hero.leadPrefix}
            <span className="font-semibold text-white underline decoration-[#3DFFA2] decoration-[3px] underline-offset-4">
              {hero.leadHighlightOne}
            </span>
            {hero.leadMiddle}
            <span className="font-semibold text-white underline decoration-[#FF4FD8] decoration-[3px] underline-offset-4">
              {hero.leadHighlightTwo}
            </span>
            {hero.leadSuffix}
          </motion.p>

          {/* Cohort Pill */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.42 }}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#2EF2E0]/45 bg-[#081C38]/85 px-3.5 py-1 text-xs font-medium text-[#C5DCF2]"
          >
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-[#3DFFA2]" />
            <span>
              {identity.school} · {identity.cohort}
            </span>
          </motion.div>

          {/* Magnetic Neo-Brutalist CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-7 flex w-full max-w-sm sm:max-w-none flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4"
          >
            <MagneticButton className="w-full sm:w-auto">
              <a
                href={hero.primaryCta.href}
                className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-[3px] border-[#02122F] bg-gradient-to-r from-[#3DFFA2] to-[#2EF2E0] px-7 py-3 font-display text-[0.95rem] font-extrabold text-[#02122F] shadow-[5px_5px_0_#FF4FD8] transition-[transform,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-[7px_7px_0_#FF4FD8]"
              >
                <span>{hero.primaryCta.label}</span>
              </a>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <a
                href={hero.secondaryCta.href}
                className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-[3px] border-[#2EF2E0] bg-[#06152D]/65 px-7 py-3 font-display text-[0.95rem] font-extrabold text-[#2EF2E0] shadow-[5px_5px_0_rgba(155,123,255,0.65)] transition-[transform,background-color,color,box-shadow] duration-150 hover:-translate-y-1 hover:bg-[#2EF2E0] hover:text-[#02122F] hover:shadow-[7px_7px_0_#FF4FD8]"
              >
                <span>{hero.secondaryCta.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                />
              </a>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Column on Desktop / Order-1 Top on Mobile: Parallax Real-Physics Snowglobe */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: globeParallaxY }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <Snowglobe
            portraitSrc={identity.portraitSrc}
            portraitAlt={identity.portraitAlt}
            shakeLabel={hero.shakeButtonLabel}
            badges={hero.badges}
          />
        </motion.div>
      </div>

      {/* Pine Forest Silhouette Along Bottom Edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-11 w-full text-[#020D22]/65"
      >
        <path
          fill="currentColor"
          d="M0,56 L0,34 L22,12 L40,36 L58,18 L78,42 L104,8 L128,40 L152,22 L176,46 L310,46 L332,16 L354,42 L374,10 L398,42 L420,24 L442,48 L610,48 L634,14 L658,42 L680,18 L702,44 L890,44 L914,12 L938,40 L962,20 L984,46 L1190,46 L1214,14 L1238,42 L1260,8 L1286,42 L1310,20 L1334,46 L1440,46 L1440,56 Z"
        />
      </svg>
    </section>
  );
}
