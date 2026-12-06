"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface IntroGateProps {
  readonly welcomeHeading: string;
  readonly subtitle: string;
  readonly skipLabel: string;
  readonly wipeHint: string;
}

const STORAGE_KEY = "nandio_intro_dismissed_v1";

export function IntroGate({
  welcomeHeading,
  subtitle,
  skipLabel,
  wipeHint,
}: IntroGateProps) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const enterBtnRef = useRef<HTMLButtonElement>(null);
  const wipedCellsRef = useRef<Set<string>>(new Set());

  const dismiss = useCallback(() => {
    setClosing(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors in restricted browsing modes
    }
    window.setTimeout(() => {
      setVisible(false);
    }, 380);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // continue
    }
    setVisible(true);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!visible) return;
    enterBtnRef.current?.focus();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paintFrost = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const grad = ctx.createLinearGradient(
        0,
        0,
        window.innerWidth,
        window.innerHeight
      );
      grad.addColorStop(0, "rgba(13, 31, 66, 0.88)");
      grad.addColorStop(0.55, "rgba(24, 48, 89, 0.84)");
      grad.addColorStop(1, "rgba(7, 20, 46, 0.90)");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      // Subtle frost crystals
      ctx.fillStyle = "rgba(234, 245, 255, 0.08)";
      for (let x = 24; x < window.innerWidth; x += 54) {
        for (let y = 24; y < window.innerHeight; y += 54) {
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    paintFrost();
    window.addEventListener("resize", paintFrost);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("resize", paintFrost);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss, visible]);

  const wipeAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || closing) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    const radial = ctx.createRadialGradient(
      clientX,
      clientY,
      12,
      clientX,
      clientY,
      68
    );
    radial.addColorStop(0, "rgba(0,0,0,0.95)");
    radial.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(clientX, clientY, 68, 0, Math.PI * 2);
    ctx.fill();

    const cellKey = `${Math.floor(clientX / 72)}:${Math.floor(clientY / 72)}`;
    wipedCellsRef.current.add(cellKey);
    const totalCols = Math.max(1, Math.ceil(window.innerWidth / 72));
    const totalRows = Math.max(1, Math.ceil(window.innerHeight / 72));
    const ratio = wipedCellsRef.current.size / (totalCols * totalRows);
    if (ratio > 0.22) {
      dismiss();
    }
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-welcome-title"
      onPointerMove={(e) => wipeAt(e.clientX, e.clientY)}
      onPointerDown={(e) => wipeAt(e.clientX, e.clientY)}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-md transition-opacity duration-300 ${
        closing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-4 flex max-w-md flex-col items-center text-center">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-2 border-[#02122F] bg-[#2EF2E0] px-3.5 py-1 font-display text-xs font-extrabold uppercase tracking-wider text-[#02122F] shadow-[3px_3px_0_#FF4FD8]">
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
          {wipeHint}
        </span>

        <h2
          id="intro-welcome-title"
          className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-white drop-shadow-[4px_4px_0_#02122F]"
        >
          {welcomeHeading}
          <span className="text-[#3DFFA2]">.</span>
        </h2>

        <p className="mt-2 font-sans text-sm sm:text-base font-medium text-[#EAF2FA]/90">
          {subtitle}
        </p>

        <button
          ref={enterBtnRef}
          type="button"
          onClick={dismiss}
          style={{ touchAction: "manipulation" }}
          className="mt-7 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border-[3px] border-[#02122F] bg-gradient-to-r from-[#3DFFA2] to-[#2EF2E0] px-8 py-3 font-display text-sm sm:text-base font-extrabold text-[#02122F] shadow-[5px_5px_0_#FF4FD8] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
        >
          {skipLabel}
        </button>
      </div>
    </div>
  );
}
