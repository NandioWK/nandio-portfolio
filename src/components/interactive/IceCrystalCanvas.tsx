"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Rotate3d } from "lucide-react";

type Vec3 = readonly [number, number, number];

interface Face3D {
  readonly verts: readonly Vec3[];
  readonly baseRgb: readonly [number, number, number];
}

function rotatePoint(
  p: Vec3,
  rx: number,
  ry: number,
  rz: number
): [number, number, number] {
  const [x0, y0, z0] = p;
  // X rotation
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = y0 * cosX - z0 * sinX;
  const z1 = y0 * sinX + z0 * cosX;
  // Y rotation
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = x0 * cosY + z1 * sinY;
  const z2 = -x0 * sinY + z1 * cosY;
  // Z rotation
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;
  return [x3, y3, z2];
}

function buildSnowflakeCrystalFaces(): Face3D[] {
  const faces: Face3D[] = [];
  const armAngles = [0, 60, 120, 180, 240, 300];

  const rotZ = ([x, y, z]: Vec3, deg: number): Vec3 => {
    const r = (deg * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    return [x * c - y * s, x * s + y * c, z];
  };

  for (const deg of armAngles) {
    // Volumetric 3D diamond spear arm (4 triangular faces on front + 4 on back)
    const apexFront: Vec3 = [0, 0, 22];
    const apexBack: Vec3 = [0, 0, -22];
    const tip: Vec3 = rotZ([0, -108, 0], deg);
    const leftMid: Vec3 = rotZ([-13, -52, 0], deg);
    const rightMid: Vec3 = rotZ([13, -52, 0], deg);

    faces.push(
      { verts: [apexFront, leftMid, tip], baseRgb: [61, 255, 162] },
      { verts: [apexFront, tip, rightMid], baseRgb: [46, 242, 224] },
      { verts: [apexBack, tip, leftMid], baseRgb: [46, 242, 224] },
      { verts: [apexBack, rightMid, tip], baseRgb: [155, 123, 255] }
    );

    // Outer 3D chevron crystal branches
    for (const side of [-1, 1] as const) {
      const bRoot: Vec3 = rotZ([side * 6, -62, 6], deg);
      const bRootBack: Vec3 = rotZ([side * 6, -62, -6], deg);
      const bTip: Vec3 = rotZ([side * 34, -84, 0], deg);
      const bOuter: Vec3 = rotZ([side * 28, -72, 0], deg);
      faces.push(
        { verts: [bRoot, bTip, bOuter], baseRgb: [61, 255, 162] },
        { verts: [bRootBack, bOuter, bTip], baseRgb: [255, 79, 216] }
      );
    }
  }

  // Central octahedral core gem
  const coreZFront: Vec3 = [0, 0, 34];
  const coreZBack: Vec3 = [0, 0, -34];
  for (let i = 0; i < 6; i++) {
    const p1 = rotZ([0, -30, 0], i * 60);
    const p2 = rotZ([0, -30, 0], (i + 1) * 60);
    faces.push(
      { verts: [coreZFront, p1, p2], baseRgb: [61, 255, 162] },
      { verts: [coreZBack, p2, p1], baseRgb: [155, 123, 255] }
    );
  }

  return faces;
}

const CRYSTAL_FACES = buildSnowflakeCrystalFaces();

export function IceCrystalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    rx: 0.42,
    ry: -0.38,
    rz: 0.12,
    vx: 0,
    vy: 0.008,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let size = canvas.clientWidth || 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      size = canvas.clientWidth || 320;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const scale = size / 285;
      const focal = 420;

      const st = dragRef.current;
      if (!st.dragging && !shouldReduceMotion) {
        st.rx += st.vx;
        st.ry += st.vy;
        st.rz += 0.0025;
        st.vx *= 0.95;
        st.vy = st.vy * 0.97 + 0.00035;
      }

      // Deep glowing backdrop orb
      const orbGrad = ctx.createRadialGradient(
        cx,
        cy,
        12,
        cx,
        cy,
        size * 0.42
      );
      orbGrad.addColorStop(0, "rgba(6, 26, 56, 0.92)");
      orbGrad.addColorStop(0.62, "rgba(18, 48, 88, 0.48)");
      orbGrad.addColorStop(1, "rgba(46, 242, 224, 0)");
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.42, 0, Math.PI * 2);
      ctx.fill();

      // Project & depth-sort all 3D crystal faces
      const projected = CRYSTAL_FACES.map((face) => {
        const pts3 = face.verts.map((v) =>
          rotatePoint(v, st.rx, st.ry, st.rz)
        );
        const p0 = pts3[0] ?? [0, 0, 0];
        const p1 = pts3[1] ?? [0, 0, 0];
        const p2 = pts3[2] ?? [0, 0, 0];

        // Surface normal for directional aurora lighting
        const ux = p1[0] - p0[0];
        const uy = p1[1] - p0[1];
        const uz = p1[2] - p0[2];
        const vx = p2[0] - p0[0];
        const vy = p2[1] - p0[1];
        const vz = p2[2] - p0[2];
        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;

        // Light vector
        const lightDot = Math.max(
          0.25,
          (nx * -0.35 + ny * -0.45 + nz * 0.82) / nLen
        );

        const avgZ = (p0[2] + p1[2] + p2[2]) / 3;
        const pts2 = pts3.map(([x, y, z]) => {
          const persp = focal / (focal - z);
          return [cx + x * scale * persp, cy + y * scale * persp] as const;
        });

        return { pts2, avgZ, lightDot, baseRgb: face.baseRgb };
      }).sort((a, b) => a.avgZ - b.avgZ);

      for (const poly of projected) {
        const [r0, g0, b0] = poly.baseRgb;
        const boost = Math.min(1.28, 0.55 + poly.lightDot * 0.78);
        const r = Math.min(255, Math.round(r0 * boost));
        const g = Math.min(255, Math.round(g0 * boost));
        const b = Math.min(255, Math.round(b0 * boost));

        ctx.beginPath();
        const first = poly.pts2[0];
        if (first) {
          ctx.moveTo(first[0], first[1]);
          for (let i = 1; i < poly.pts2.length; i++) {
            const pt = poly.pts2[i];
            if (pt) ctx.lineTo(pt[0], pt[1]);
          }
          ctx.closePath();
        }
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.86)`;
        ctx.strokeStyle = "rgba(2, 18, 47, 0.72)";
        ctx.lineWidth = 1.25;
        ctx.fill();
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [shouldReduceMotion]);

  return (
    <div className="relative mx-auto flex flex-col items-center justify-center select-none">
      {/* Outer Aurora Halo Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-60 w-60 sm:h-72 sm:w-72 rounded-full border border-[#FF4FD8]/35 shadow-[0_0_48px_rgba(46,242,224,0.22)]"
      />

      <canvas
        ref={canvasRef}
        data-interactive="true"
        role="img"
        aria-label="Interactive 3D ice crystal — drag to spin in 360 degrees"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragRef.current.dragging = true;
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastY = e.clientY;
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.dragging) return;
          const dx = e.clientX - dragRef.current.lastX;
          const dy = e.clientY - dragRef.current.lastY;
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastY = e.clientY;
          dragRef.current.ry += dx * 0.012;
          dragRef.current.rx += dy * 0.012;
          dragRef.current.vy = dx * 0.004;
          dragRef.current.vx = dy * 0.004;
        }}
        onPointerUp={() => {
          dragRef.current.dragging = false;
        }}
        onPointerCancel={() => {
          dragRef.current.dragging = false;
        }}
        style={{ touchAction: "none" }}
        className="relative z-10 h-[250px] w-[250px] sm:h-[330px] sm:w-[330px] cursor-grab active:cursor-grabbing"
      />

      <span className="-mt-2 inline-flex items-center gap-1.5 rounded-full border-2 border-[#02122F] bg-[var(--surface-elevated)] px-3.5 py-1 font-display text-xs font-extrabold text-[var(--text)] shadow-[3px_3px_0_#2EF2E0]">
        <Rotate3d aria-hidden="true" className="h-3.5 w-3.5 text-[#0096A8] dark:text-[#3DFFA2]" />
        Drag to spin 3D crystal
      </span>
    </div>
  );
}
