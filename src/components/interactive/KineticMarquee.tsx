"use client";

const TOP_ITEMS = [
  "FULL-STACK DEVELOPER",
  "PHP & LARAVEL",
  "SMK WIKRAMA BOGOR",
  "PPLG XI-3",
  "UI/UX DESIGN",
  "42 VERIFIED CERTIFICATES",
] as const;

const BOTTOM_ITEMS = [
  "8 SHIPPED PROJECTS",
  "HTML5 · CSS3 · JAVASCRIPT",
  "REACT & SVELTE",
  "FIGMA PROTOTYPING",
  "SOLID PRINCIPLES",
  "BOGOR, WEST JAVA",
] as const;

export function KineticMarquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee-track relative z-20 -my-3 overflow-hidden py-5 select-none bg-[var(--bg)]"
    >
      {/* Top Aurora Green Band */}
      <div className="-rotate-[1.2deg] border-y-[3px] border-[#02122F] bg-[#3DFFA2] py-2.5 shadow-[0_6px_0_#02122F]">
        <div className="animate-marquee-left flex w-max items-center gap-6 whitespace-nowrap">
          {[...TOP_ITEMS, ...TOP_ITEMS].map((item, idx) => (
            <span
              key={`top-${idx}`}
              className="inline-flex items-center gap-6 font-display text-xs sm:text-sm font-black tracking-[0.14em] text-[#02122F]"
            >
              <span>{item}</span>
              <span className="inline-block h-2.5 w-2.5 rotate-45 border-2 border-[#02122F] bg-[#FF4FD8]" />
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Midnight Ink Band Counter-Scrolling */}
      <div className="mt-2 rotate-[1deg] border-y-[3px] border-[#02122F] bg-[#07162E] py-2.5 shadow-[0_6px_0_#2EF2E0]">
        <div className="animate-marquee-right flex w-max items-center gap-6 whitespace-nowrap">
          {[...BOTTOM_ITEMS, ...BOTTOM_ITEMS].map((item, idx) => (
            <span
              key={`bot-${idx}`}
              className="inline-flex items-center gap-6 font-display text-xs sm:text-sm font-extrabold tracking-[0.14em] text-[#EAF2FA]"
            >
              <span>{item}</span>
              <span className="text-[#2EF2E0]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
