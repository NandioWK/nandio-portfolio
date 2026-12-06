"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  wobble: number;
  wobbleSpeed: number;
  isStar: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

const SPARK_COLORS = ["#3DFFA2", "#2EF2E0", "#9B7BFF", "#FF4FD8"] as const;

export function WinterAtmosphere() {
  const shouldReduceMotion = useReducedMotion();
  const snowCanvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [finePointer, setFinePointer] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = snowCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flakeCount = width < 768 ? 28 : 52;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, i) => ({
      x: ((i * 137.5) % 100) * (width / 100),
      y: ((i * 73.1) % 100) * (height / 100),
      r: 1.5 + (i % 4) * 1.05,
      vy: 0.35 + (i % 5) * 0.22,
      vx: (i % 2 === 0 ? 1 : -1) * (0.12 + (i % 3) * 0.08),
      alpha: 0.25 + (i % 4) * 0.14,
      wobble: i * 0.9,
      wobbleSpeed: 0.012 + (i % 3) * 0.006,
      isStar: i % 6 === 0,
    }));

    const sparks: Spark[] = [];

    let mouseX = width / 2;
    let mouseY = height / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let prevMouseX = mouseX;
    let windX = 0;
    let lastScrollY = window.scrollY;
    let scrollBoostY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - prevMouseX;
      prevMouseX = e.clientX;
      windX = Math.max(-1.8, Math.min(1.8, windX * 0.85 + dx * 0.025));
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${
          mouseY - 4
        }px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, summary, input, textarea, [data-interactive='true']")
      );
      setHoveringInteractive(isInteractive);
    };

    const onPointerDown = (e: PointerEvent) => {
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI * 2 * i) / 10;
        const speed = 1.6 + (i % 3) * 0.9;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: SPARK_COLORS[i % SPARK_COLORS.length] ?? "#3DFFA2",
        });
      }
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoostY = Math.max(-2.5, Math.min(2.5, dy * 0.04));
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    const render = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        windX *= 0.96;
        scrollBoostY *= 0.9;

        const isDark = document.documentElement.classList.contains("dark");

        for (const f of flakes) {
          f.wobble += f.wobbleSpeed;
          f.x += f.vx + Math.sin(f.wobble) * 0.28 + windX * 0.35;
          f.y += f.vy - scrollBoostY * 0.35;

          if (f.y > height + 12) {
            f.y = -10;
            f.x = Math.random() * width;
          } else if (f.y < -12) {
            f.y = height + 10;
          }
          if (f.x > width + 12) f.x = -10;
          if (f.x < -12) f.x = width + 10;

          ctx.save();
          ctx.translate(f.x, f.y);
          const flakeColor = isDark
            ? `rgba(234, 244, 255, ${f.alpha})`
            : `rgba(125, 158, 196, ${f.alpha * 0.85})`;

          if (f.isStar && f.r > 2.4) {
            ctx.strokeStyle = flakeColor;
            ctx.lineWidth = 1.25;
            for (let a = 0; a < 3; a++) {
              ctx.rotate(Math.PI / 3);
              ctx.beginPath();
              ctx.moveTo(-f.r * 1.4, 0);
              ctx.lineTo(f.r * 1.4, 0);
              ctx.stroke();
            }
          } else {
            ctx.fillStyle = flakeColor;
            ctx.beginPath();
            ctx.arc(0, 0, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Render click burst sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const sp = sparks[i];
          if (!sp) continue;
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.06;
          sp.life -= 0.04;
          if (sp.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = sp.life;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        // Smooth spring cursor ring
        ringX += (mouseX - ringX) * 0.22;
        ringY += (mouseY - ringY) * 0.22;
        if (cursorRingRef.current) {
          cursorRingRef.current.style.transform = `translate3d(${
            ringX - 18
          }px, ${ringY - 18}px, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <>
      <canvas
        ref={snowCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      />
      {finePointer ? (
        <>
          <div
            ref={cursorRingRef}
            aria-hidden="true"
            className={`pointer-events-none fixed left-0 top-0 z-[60] flex h-9 w-9 items-center justify-center rounded-full border-2 transition-[width,height,border-color,background-color] duration-150 ${
              hoveringInteractive
                ? "scale-125 border-[#FF4FD8] bg-[#3DFFA2]/20 shadow-[0_0_18px_rgba(61,255,162,0.45)]"
                : "border-[#2EF2E0]/75 bg-transparent"
            }`}
          />
          <div
            ref={cursorDotRef}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[60] h-2 w-2 rounded-full bg-[#FF4FD8]"
          />
        </>
      ) : null}
    </>
  );
}
