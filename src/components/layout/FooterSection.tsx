"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Snowflake } from "lucide-react";
import type { NavItem, PortfolioData, SocialLink } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface FooterSectionProps {
  readonly brandWordmark: string;
  readonly brandDot: string;
  readonly footer: PortfolioData["footer"];
  readonly navItems: readonly NavItem[];
  readonly socials: readonly SocialLink[];
}

function SocialCircleIcon({ icon }: { readonly icon: SocialLink["icon"] }) {
  switch (icon) {
    case "github":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4"
        >
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <span aria-hidden="true" className="font-display text-xs font-black">
          in
        </span>
      );
    case "instagram":
      return (
        <span aria-hidden="true" className="font-display text-xs font-black">
          IG
        </span>
      );
    case "youtube":
      return (
        <span aria-hidden="true" className="font-display text-xs font-black">
          YT
        </span>
      );
    case "whatsapp":
      return (
        <span aria-hidden="true" className="font-display text-xs font-black">
          WA
        </span>
      );
    case "jurnalku":
      return (
        <span aria-hidden="true" className="font-display text-xs font-black">
          JK
        </span>
      );
    case "mail":
      return <Mail aria-hidden="true" className="h-4 w-4" />;
  }
}

const FOOTER_STARS = [
  { id: 1, left: "8%", top: "18%", size: 3, dur: "2.8s", delay: "0s" },
  { id: 2, left: "19%", top: "32%", size: 4, dur: "3.6s", delay: "0.8s" },
  { id: 3, left: "31%", top: "14%", size: 2.5, dur: "2.5s", delay: "1.4s" },
  { id: 4, left: "46%", top: "24%", size: 3.5, dur: "4.0s", delay: "0.3s" },
  { id: 5, left: "62%", top: "16%", size: 4, dur: "3.1s", delay: "1.9s" },
  { id: 6, left: "74%", top: "28%", size: 3, dur: "2.9s", delay: "0.6s" },
  { id: 7, left: "86%", top: "20%", size: 4.5, dur: "3.8s", delay: "1.2s" },
  { id: 8, left: "92%", top: "48%", size: 3, dur: "3.3s", delay: "2.1s" },
  { id: 9, left: "68%", top: "64%", size: 2.5, dur: "2.7s", delay: "0.9s" },
  { id: 10, left: "81%", top: "74%", size: 3.5, dur: "3.5s", delay: "1.6s" },
] as const;

export function FooterSection({
  brandWordmark,
  brandDot,
  footer,
  navItems,
  socials,
}: FooterSectionProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [lampOn, setLampOn] = useState(true);
  const [snowmanWave, setSnowmanWave] = useState(false);

  return (
    <footer className="relative overflow-hidden text-white">
      {/* Interactive Winter Diorama Horizon (Street Lamp + Cool Sunglasses Snowman — Matching step_34_shot_2_d1440_footer_clean.png) */}
      <div className="relative bg-[var(--bg2)] pt-8 sm:pt-12">
        <div className="portfolio-container relative z-10 flex items-end justify-end gap-4 sm:gap-8 pr-4 sm:pr-12 pb-2">
          {/* Interactive Vintage Street Lamp (Visible on both Mobile & Desktop) */}
          <button
            type="button"
            onClick={() => setLampOn((prev) => !prev)}
            aria-pressed={lampOn}
            aria-label={lampOn ? "Turn street lamp off" : "Turn street lamp on"}
            title={lampOn ? "Click to dim street lamp" : "Click to light street lamp"}
            className="group relative flex flex-col items-center cursor-pointer"
          >
            {lampOn ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(255,232,148,0.52)_0%,rgba(46,242,224,0.14)_55%,transparent_75%)]"
              />
            ) : null}
            <svg viewBox="0 0 60 148" className="relative z-10 h-24 w-11 sm:h-32 sm:w-14">
              {/* Lantern Top */}
              <polygon
                points="20,10 40,10 45,28 15,28"
                fill={lampOn ? "#FFE584" : "#344968"}
                stroke="#02122F"
                strokeWidth="3"
              />
              <polygon points="16,10 44,10 30,2" fill="#02122F" />
              {/* Post */}
              <rect x="27" y="28" width="6" height="112" fill="#1D2C45" stroke="#02122F" strokeWidth="2" />
              <rect x="19" y="138" width="22" height="7" rx="3" fill="#1D2C45" stroke="#02122F" strokeWidth="2" />
            </svg>
          </button>

          {/* Interactive Cool Sunglasses Snowman with Speech Bubble */}
          <motion.button
            type="button"
            onClick={() => {
              setSnowmanWave(true);
              window.setTimeout(() => setSnowmanWave(false), 1800);
            }}
            whileHover={shouldReduceMotion ? undefined : { y: -4, rotate: -2 }}
            aria-label="Wave hello to the snowman"
            title="Click to wave!"
            className="relative z-10 cursor-pointer"
          >
            <AnimatePresence>
              {snowmanWave ? (
                <motion.span
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.9 }}
                  className="pointer-events-none absolute -top-9 right-0 whitespace-nowrap rounded-full border-2 border-[#02122F] bg-[#3DFFA2] px-3 py-1 font-display text-[0.7rem] font-extrabold text-[#02122F] shadow-[3px_3px_0_#FF4FD8]"
                >
                  Hi! Let’s build together!
                </motion.span>
              ) : null}
            </AnimatePresence>
            <svg
              viewBox="0 0 150 156"
              className="h-28 w-28 sm:h-36 sm:w-36 drop-shadow-[0_8px_16px_rgba(2,18,47,0.16)]"
            >
              {/* Ground Shadow */}
              <ellipse cx="75" cy="148" rx="40" ry="6" fill="rgba(2,18,47,0.14)" />

              {/* Left & Right Twig Arms */}
              <g
                style={{
                  transformOrigin: "46px 76px",
                  transform: snowmanWave ? "rotate(-22deg)" : "rotate(0deg)",
                  transition: "transform 0.25s ease-out",
                }}
              >
                <line x1="46" y1="78" x2="14" y2="56" stroke="#6E4726" strokeWidth="4" strokeLinecap="round" />
                <line x1="22" y1="62" x2="14" y2="48" stroke="#6E4726" strokeWidth="3" strokeLinecap="round" />
              </g>
              <g
                style={{
                  transformOrigin: "104px 76px",
                  transform: snowmanWave ? "rotate(24deg)" : "rotate(0deg)",
                  transition: "transform 0.25s ease-out",
                }}
              >
                <line x1="104" y1="78" x2="136" y2="54" stroke="#6E4726" strokeWidth="4" strokeLinecap="round" />
                <line x1="126" y1="61" x2="136" y2="45" stroke="#6E4726" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Bottom & Middle Snowballs */}
              <circle cx="75" cy="112" r="34" fill="#FFFFFF" stroke="#CFDCEB" strokeWidth="3" />
              <circle cx="75" cy="68" r="24" fill="#FFFFFF" stroke="#CFDCEB" strokeWidth="3" />
              <circle cx="75" cy="34" r="18" fill="#FFFFFF" stroke="#CFDCEB" strokeWidth="2.5" />

              {/* Striped Aurora Scarf */}
              <rect x="54" y="46" width="42" height="10" rx="5" fill="#FF4FD8" stroke="#02122F" strokeWidth="2.2" />
              <rect x="64" y="46" width="10" height="10" fill="#3DFFA2" />
              <rect x="82" y="50" width="11" height="24" rx="4" fill="#FF4FD8" stroke="#02122F" strokeWidth="2.2" />
              <rect x="82" y="58" width="11" height="7" fill="#3DFFA2" />

              {/* Cool Cyan-Rimmed Sunglasses */}
              <rect x="59" y="26" width="14" height="9" rx="2.5" fill="#02122F" stroke="#2EF2E0" strokeWidth="2" />
              <rect x="77" y="26" width="14" height="9" rx="2.5" fill="#02122F" stroke="#2EF2E0" strokeWidth="2" />
              <line x1="73" y1="30" x2="77" y2="30" stroke="#2EF2E0" strokeWidth="2" />

              {/* Carrot Smile & Coal Buttons */}
              <polygon points="75,36 88,39 75,42" fill="#FF7E36" />
              <circle cx="75" cy="76" r="3" fill="#02122F" />
              <circle cx="75" cy="90" r="3" fill="#02122F" />
              <circle cx="75" cy="108" r="3" fill="#02122F" />

              {/* Winter Top Hat / Beanie */}
              <rect x="58" y="14" width="34" height="8" rx="3" fill="#1D2C45" />
              <rect x="63" y="4" width="24" height="12" rx="3" fill="#02122F" />
            </svg>
          </motion.button>
        </div>

        {/* Sculpted White Snowbank Edge Into Footer */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          className="block h-7 sm:h-9 w-full"
        >
          <path
            d="M0,18 C240,38 480,2 740,20 C1020,38 1240,6 1440,20 L1440,42 L0,42 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Main Arctic Midnight CTA Band (Left-Aligned Like Reference step_34_shot_2_d1440_footer_clean.png) */}
      <div
        style={{ backgroundImage: "var(--footer-cta-bg)" }}
        className="relative overflow-hidden border-t-4 border-white py-16 sm:py-24"
      >
        {/* Twinkling Midnight Starfield + Shooting Star */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {FOOTER_STARS.map((star) => (
            <span
              key={star.id}
              style={
                {
                  left: star.left,
                  top: star.top,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  "--twinkle-dur": star.dur,
                  "--twinkle-delay": star.delay,
                } as CSSProperties
              }
              className="animate-star-twinkle absolute rounded-full bg-white shadow-[0_0_8px_#2EF2E0]"
            />
          ))}
          <span className="animate-shooting-star absolute right-[12%] top-[14%] h-[2px] w-28 rounded-full bg-gradient-to-l from-white via-[#3DFFA2] to-transparent" />
        </div>
        {/* Top Pine-Icicle Trim */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 32"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 h-6 w-full text-[#06102A]/55"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,12 L1395,28 L1350,10 L1305,26 L1260,12 L1215,28 L1170,10 L1125,24 L1080,10 L1035,28 L990,12 L945,26 L900,10 L855,28 L810,12 L765,26 L720,10 L675,28 L630,12 L585,26 L540,10 L495,28 L450,12 L405,26 L360,10 L315,28 L270,12 L225,26 L180,10 L135,28 L90,12 L45,26 L0,12 Z"
          />
        </svg>

        <div className="portfolio-container relative z-10 flex flex-col items-start text-left">
          <h2 className="max-w-3xl font-display text-[clamp(2.45rem,6.4vw,5.35rem)] font-black leading-[1.03] tracking-[-0.045em] text-white text-balance">
            {footer.ctaHeading}
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#C8DBEF]">
            {footer.ctaSubcopy}
          </p>

          <div className="mt-8 flex w-full max-w-md sm:max-w-none flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <MagneticButton className="w-full sm:w-auto">
              <a
                href={footer.primaryCta.href}
                className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-[3px] border-[#02122F] bg-gradient-to-r from-[#3DFFA2] to-[#2EF2E0] px-7 py-3 font-display text-[0.95rem] font-extrabold text-[#02122F] shadow-[5px_5px_0_#FF4FD8] transition-transform duration-150 hover:-translate-y-1"
              >
                <span>{footer.primaryCta.label}</span>
              </a>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <a
                href={footer.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-[3px] border-[#02122F] bg-[#FF4FD8] px-7 py-3 font-display text-[0.95rem] font-extrabold text-[#02122F] shadow-[5px_5px_0_#3DFFA2] transition-transform duration-150 hover:-translate-y-1"
              >
                <span>{footer.secondaryCta.label}</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Centered Midnight Bottom Bar Matching Reference */}
      <div
        style={{ backgroundColor: "var(--footer-bar-bg)" }}
        className="border-t border-white/10 py-10"
      >
        <div className="portfolio-container flex flex-col items-center gap-5 text-center">
          <a
            href="#home"
            translate="no"
            className="font-display text-xl font-extrabold tracking-tight text-white"
          >
            {brandWordmark}
            <span className="text-[#3DFFA2]">{brandDot}</span>
          </a>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="font-display text-[0.83rem] font-semibold text-[#A9BEDA] transition-colors duration-150 hover:text-[#3DFFA2]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-center gap-3">
            {socials.slice(0, 5).map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (${social.handle})`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#C8DBEF] transition-[background-color,color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#3DFFA2] hover:bg-[#3DFFA2] hover:text-[#02122F]"
              >
                <SocialCircleIcon icon={social.icon} />
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center gap-3 w-full max-w-2xl border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                window.dispatchEvent(new Event("nandio:replay-intro"));
              }}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#2EF2E0]/40 bg-white/5 px-3.5 py-1 font-display text-xs font-bold text-[#2EF2E0] transition-colors duration-150 hover:bg-[#2EF2E0] hover:text-[#02122F]"
            >
              <Snowflake aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Replay frost intro</span>
            </button>
            <p className="text-xs text-[#8BA3C5]">{footer.copyrightLine}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
