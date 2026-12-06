"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Hand, Palette, Server } from "lucide-react";
import type { HeroBadge } from "@/data/portfolio";
import { AURORA_COMPLEMENT_HEX, AURORA_HEX } from "@/components/ui/AuroraHelpers";

interface SnowglobeProps {
  readonly portraitSrc: string;
  readonly portraitAlt: string;
  readonly shakeLabel: string;
  readonly badges: readonly HeroBadge[];
}

interface GlobeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

function BadgeGlyph({ icon }: { readonly icon: HeroBadge["icon"] }) {
  switch (icon) {
    case "code":
      return <Code2 aria-hidden="true" className="h-5 w-5 text-[#02122F]" />;
    case "server":
      return <Server aria-hidden="true" className="h-5 w-5 text-[#02122F]" />;
    case "palette":
      return <Palette aria-hidden="true" className="h-5 w-5 text-[#02122F]" />;
  }
}

export function Snowglobe({
  portraitSrc,
  portraitAlt,
  shakeLabel,
  badges,
}: SnowglobeProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [isShaken, setIsShaken] = useState(false);
  const [activeBadgeId, setActiveBadgeId] = useState<string | null>(null);

  const globeWrapRef = useRef<HTMLDivElement>(null);
  const snowCanvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<GlobeParticle[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const triggerBlizzardImpulse = useCallback(() => {
    const canvas = snowCanvasRef.current;
    const size = canvas ? canvas.clientWidth || 320 : 320;
    const cx = size / 2;
    const cy = size / 2;

    for (const p of particlesRef.current) {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const angle = Math.atan2(dy, dx) + Math.PI / 2;
      const speed = 5.5 + Math.random() * 5.5;
      p.vx = Math.cos(angle) * speed + (Math.random() - 0.5) * 4;
      p.vy = Math.sin(angle) * speed - 3.5;
    }
  }, []);

  const handleShake = () => {
    setIsShaken(false);
    triggerBlizzardImpulse();
    window.requestAnimationFrame(() => {
      setIsShaken(true);
    });
  };

  useEffect(() => {
    const canvas = snowCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let size = canvas.clientWidth || 300;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const initParticles = (s: number) => {
      const count = 64;
      const radius = s / 2 - 8;
      particlesRef.current = Array.from({ length: count }, (_, i) => {
        const ang = (i * 2.39996) % (Math.PI * 2);
        const dist = Math.sqrt((i + 0.5) / count) * (radius * 0.92);
        return {
          x: s / 2 + Math.cos(ang) * dist,
          y: s / 2 + Math.sin(ang) * dist,
          vx: (Math.random() - 0.5) * 0.7,
          vy: 0.4 + Math.random() * 0.9,
          r: 1.8 + (i % 4) * 0.95,
          alpha: 0.65 + (i % 3) * 0.14,
        };
      });
    };

    const resize = () => {
      size = canvas.clientWidth || 300;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particlesRef.current.length === 0) {
        initParticles(size);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let tick = 0;

    const step = () => {
      tick += 0.025;
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const maxR = size / 2 - 6;

      for (const p of particlesRef.current) {
        if (!shouldReduceMotion) {
          // Gravity + gentle winter swirl
          p.vy += 0.032;
          p.vx += Math.sin(tick + p.y * 0.03) * 0.022;

          // Cursor swirl interaction inside the glass sphere
          if (pointerRef.current.active) {
            const dx = p.x - pointerRef.current.x;
            const dy = p.y - pointerRef.current.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 5400 && distSq > 4) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / 74) * 0.85;
              p.vx += (dx / dist) * force - (dy / dist) * force * 0.8;
              p.vy += (dy / dist) * force + (dx / dist) * force * 0.8;
            }
          }

          p.vx *= 0.982;
          p.vy = Math.min(2.6, p.vy * 0.988);

          p.x += p.vx;
          p.y += p.vy;

          // Circular glass wall bounce / respawn at top arc
          const rx = p.x - cx;
          const ry = p.y - cy;
          const distFromCenter = Math.sqrt(rx * rx + ry * ry);
          if (distFromCenter > maxR) {
            if (ry > 0) {
              // Settled at bottom -> respawn softly near top dome
              const spawnX = (Math.random() - 0.5) * maxR * 1.4;
              p.x = cx + spawnX;
              p.y = cy - Math.sqrt(Math.max(0, maxR * maxR - spawnX * spawnX)) + 8;
              p.vx = (Math.random() - 0.5) * 0.8;
              p.vy = 0.4 + Math.random() * 0.7;
            } else {
              // Reflect inward off upper glass dome
              const nx = rx / distFromCenter;
              const ny = ry / distFromCenter;
              p.x = cx + nx * (maxR - 2);
              p.y = cy + ny * (maxR - 2);
              p.vx -= 1.4 * (p.vx * nx + p.vy * ny) * nx;
              p.vy -= 1.4 * (p.vx * nx + p.vy * ny) * ny;
            }
          }
        }

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
        ctx.shadowBlur = 4;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [shouldReduceMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    pointerRef.current = { x: localX, y: localY, active: true };

    if (!shouldReduceMotion && globeWrapRef.current) {
      const nx = (localX / rect.width - 0.5) * 2;
      const ny = (localY / rect.height - 0.5) * 2;
      globeWrapRef.current.style.transform = `perspective(800px) rotateX(${(
        -ny * 8
      ).toFixed(2)}deg) rotateY(${(nx * 10).toFixed(2)}deg)`;
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    if (globeWrapRef.current) {
      globeWrapRef.current.style.transform =
        "perspective(800px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <div className="relative mx-auto flex flex-col items-center select-none">
      <div
        onAnimationEnd={() => setIsShaken(false)}
        className={`relative ${
          isShaken ? "animate-globe-shake" : "animate-globe-float"
        }`}
      >
        <div
          ref={globeWrapRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleShake}
          data-interactive="true"
          className="relative cursor-pointer transition-transform duration-200 ease-out"
        >
          {/* Outer Aurora Orbit Ring + Orbiting Satellite Gems */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3.5 sm:-inset-5 rounded-full border border-[#FF4FD8]/55 shadow-[0_0_46px_rgba(46,242,224,0.28)]"
          >
            <div className="animate-orbit-slow absolute inset-0 rounded-full">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#3DFFA2] shadow-[0_0_12px_#3DFFA2]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#FF4FD8] shadow-[0_0_10px_#FF4FD8]" />
            </div>
          </div>

          {/* Glass Globe Sphere */}
          <div className="relative h-[228px] w-[228px] sm:h-[304px] sm:w-[304px] lg:h-[344px] lg:w-[344px] overflow-hidden rounded-full border-[4px] border-[#2EF2E0] bg-[#081C38] shadow-[inset_0_0_36px_rgba(46,242,224,0.5),0_22px_54px_rgba(2,18,47,0.68)]">
            <Image
              src={portraitSrc}
              alt={portraitAlt}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 228px, (max-width: 1024px) 304px, 344px"
              className="object-cover object-center scale-[1.03]"
            />

            {/* Real 2D Physics Snowfall Canvas */}
            <canvas
              ref={snowCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            />

            {/* Glass Specular Reflection Arc + Snowbank Base */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_26%_20%,rgba(255,255,255,0.34),transparent_40%),linear-gradient(to_top,rgba(255,255,255,0.55)_0%,transparent_14%)]"
            />
          </div>

          {/* 3 Floating Neo-Brutalist Capability Badges with Interactive Pill Tooltips */}
          {badges.map((badge, idx) => {
            const isOpen = activeBadgeId === badge.id;
            return (
              <motion.button
                key={badge.id}
                type="button"
                aria-label={badge.label}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveBadgeId((prev) =>
                    prev === badge.id ? null : badge.id
                  );
                }}
                onMouseEnter={() => setActiveBadgeId(badge.id)}
                onMouseLeave={() => setActiveBadgeId(null)}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, idx % 2 === 0 ? -6 : 6, 0] }
                }
                transition={{
                  duration: 3 + idx * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  backgroundColor: AURORA_HEX[badge.accent],
                  boxShadow: `3px 3px 0 ${AURORA_COMPLEMENT_HEX[badge.accent]}`,
                }}
                className={`absolute ${badge.positionClass} z-20 flex h-11 min-w-11 sm:h-12 sm:min-w-12 cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-[3px] border-[#02122F] px-2.5 transition-transform duration-150 hover:scale-110`}
              >
                <BadgeGlyph icon={badge.icon} />
                {isOpen ? (
                  <span className="pr-1 font-display text-xs font-extrabold whitespace-nowrap text-[#02122F]">
                    {badge.label}
                  </span>
                ) : null}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Trapezoid Snowglobe Pedestal Plate + Interactive Shake Button */}
      <div className="relative z-10 -mt-3 flex w-[196px] sm:w-[238px] flex-col items-center rounded-b-2xl rounded-t-lg border-[3px] border-[#02122F] bg-[#07142B] px-4 py-2.5 shadow-[0_14px_28px_rgba(0,0,0,0.5)]">
        <button
          type="button"
          onClick={handleShake}
          style={{ touchAction: "manipulation" }}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#02122F] bg-[#3DFFA2] px-4 py-1 font-display text-xs font-extrabold tracking-tight text-[#02122F] shadow-[2px_2px_0_#FF4FD8] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Hand aria-hidden="true" className="h-3.5 w-3.5" />
          {shakeLabel}
        </button>
      </div>
    </div>
  );
}
