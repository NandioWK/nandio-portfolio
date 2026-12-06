"use client";

import { useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface TiltCardProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly maxTilt?: number;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 5.5,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(() => {
      if (!cardRef.current) return;
      cardRef.current.style.transform = `perspective(950px) rotateX(${(
        -ny * maxTilt
      ).toFixed(2)}deg) rotateY(${(nx * maxTilt).toFixed(2)}deg)`;
    });
  };

  const handleLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(950px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
