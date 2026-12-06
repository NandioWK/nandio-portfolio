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
  const [wipePct, setWipePct] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const enterBtnRef = useRef<HTMLButtonElement>(null);
  const wipedCellsRef = useRef<Set<string>>(new Set());

  const dismiss = useCallback(() => {
    setClosing(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage restrictions
    }
    window.setTimeout(() => {
      setVisible(false);
      setClosing(false);
    }, 420);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }

    const openReplay = () => {
      wipedCellsRef.current.clear();
      setWipePct(0);
      setClosing(false);
      setVisible(true);
    };
    window.addEventListener("nandio:replay-intro", openReplay);

    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
        setVisible(false);
        return () => window.removeEventListener("nandio:replay-intro", openReplay);
      }
    } catch {
      // continue
    }
    setVisible(true);

    return () => window.removeEventListener("nandio:replay-intro", openReplay);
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
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Authentic translucent frosted condensation layer
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "rgba(218, 234, 249, 0.72)");
      grad.addColorStop(0.5, "rgba(190, 214, 238, 0.68)");
      grad.addColorStop(1, "rgba(222, 236, 250, 0.76)");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Delicate crystalline frost veins & specular droplets
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 1.2;
      for (let x = 28; x < w; x += 68) {
        for (let y = 28; y < h; y += 68) {
          ctx.beginPath();
          ctx.moveTo(x - 6, y);
          ctx.lineTo(x + 6, y);
          ctx.moveTo(x, y - 6);
          ctx.lineTo(x, y + 6);
          ctx.stroke();

          ctx.fillStyle = "rgba(255, 255, 255, 0.32)";
          ctx.beginPath();
          ctx.arc(x + 22, y + 18, 2.1, 0, Math.PI * 2);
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
      16,
      clientX,
      clientY,
      82
    );
    radial.addColorStop(0, "rgba(0,0,0,1)");
    radial.addColorStop(0.7, "rgba(0,0,0,0.85)");
    radial.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(clientX, clientY, 82, 0, Math.PI * 2);
    ctx.fill();

    const cellKey = `${Math.floor(clientX / 68)}:${Math.floor(clientY / 68)}`;
    wipedCellsRef.current.add(cellKey);
    const totalCols = Math.max(1, Math.ceil(window.innerWidth / 68));
    const totalRows = Math.max(1, Math.ceil(window.innerHeight / 68));
    const ratio = wipedCellsRef.current.size / (totalCols * totalRows);
    const normalized = Math.min(100, Math.round((ratio / 0.22) * 100));
    setWipePct(normalized);
    if (ratio >= 0.22) {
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
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-xl transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        closing ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-4 flex max-w-md flex-col items-center rounded-3xl border-[3px] border-[#02122F] bg-[#07162E]/82 px-7 py-8 text-center shadow-[10px_10px_0_#2EF2E0] backdrop-blur-md">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-2 border-[#02122F] bg-[#2EF2E0] px-3.5 py-1 font-display text-xs font-extrabold uppercase tracking-wider text-[#02122F] shadow-[3px_3px_0_#FF4FD8]">
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
          {wipePct > 0 ? `Frost cleared · ${wipePct}%` : wipeHint}
        </span>

        <h2
          id="intro-welcome-title"
          className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-white drop-shadow-[4px_4px_0_#9B7BFF]"
        >
          {welcomeHeading}
          <span className="text-[#3DFFA2]">.</span>
        </h2>

        <p className="mt-2 font-sans text-sm sm:text-base font-medium text-[#EAF2FA]/92">
          {subtitle}
        </p>

        {/* Wipe Progress Bar */}
        <div
          aria-hidden="true"
          className="mt-4 h-2 w-44 overflow-hidden rounded-full border border-[#02122F] bg-white/15"
        >
          <div
            style={{ width: `${wipePct}%` }}
            className="h-full bg-gradient-to-r from-[#3DFFA2] via-[#2EF2E0] to-[#FF4FD8] transition-[width] duration-150"
          />
        </div>

        <button
          ref={enterBtnRef}
          type="button"
          onClick={dismiss}
          style={{ touchAction: "manipulation" }}
          className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border-[3px] border-[#02122F] bg-gradient-to-r from-[#3DFFA2] to-[#2EF2E0] px-8 py-3 font-display text-sm sm:text-base font-extrabold text-[#02122F] shadow-[5px_5px_0_#FF4FD8] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97]"
        >
          {skipLabel}
        </button>
      </div>
    </div>
  );
}
