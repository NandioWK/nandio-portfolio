"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function HeroAuroraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      if (!canvas) return;
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || 320;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let pointerRatioX = 0.5;
    const onMove = (e: PointerEvent) => {
      pointerRatioX = e.clientX / Math.max(1, window.innerWidth);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    let t = 0;
    let rafId = 0;

    const ribbons = [
      { colorA: "rgba(61, 255, 162, 0.28)", colorB: "rgba(46, 242, 224, 0)", amp: 34, freq: 0.0042, speed: 0.018, baseY: 88 },
      { colorA: "rgba(46, 242, 224, 0.24)", colorB: "rgba(155, 123, 255, 0)", amp: 42, freq: 0.0034, speed: -0.014, baseY: 112 },
      { colorA: "rgba(155, 123, 255, 0.26)", colorB: "rgba(255, 79, 216, 0)", amp: 30, freq: 0.0051, speed: 0.022, baseY: 96 },
    ] as const;

    const draw = () => {
      if (!document.hidden) {
        t += 1;
        ctx.clearRect(0, 0, width, height);

        for (const rb of ribbons) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          for (let x = 0; x <= width; x += 28) {
            const cursorPull =
              Math.exp(-Math.pow(x / width - pointerRatioX, 2) * 8) * 26;
            const y =
              rb.baseY +
              Math.sin(x * rb.freq + t * rb.speed) * rb.amp +
              Math.cos(x * rb.freq * 1.7 - t * rb.speed * 0.8) * (rb.amp * 0.45) +
              cursorPull;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, 0);
          ctx.closePath();

          const grad = ctx.createLinearGradient(0, 0, 0, rb.baseY + rb.amp * 2.2);
          grad.addColorStop(0, rb.colorA);
          grad.addColorStop(1, rb.colorB);
          ctx.fillStyle = grad;
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-14 h-72 w-full opacity-90"
    />
  );
}
