"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  Figma,
  FolderGit2,
  Hand,
  Layers,
  X,
} from "lucide-react";
import type {
  PortfolioData,
  ProjectCategory,
  ProjectItem,
  ProjectLink,
} from "@/data/portfolio";
import { AURORA_HEX, CHIP_ROTATIONS } from "@/components/ui/AuroraHelpers";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ProjectsGondolaProps {
  readonly projects: PortfolioData["projects"];
}

function ActionIcon({ kind }: { readonly kind: ProjectLink["kind"] }) {
  switch (kind) {
    case "github":
      return <FolderGit2 aria-hidden="true" className="h-3.5 w-3.5" />;
    case "figma":
      return <Figma aria-hidden="true" className="h-3.5 w-3.5" />;
    case "jurnalku":
      return <Layers aria-hidden="true" className="h-3.5 w-3.5" />;
    case "live":
      return <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />;
  }
}

export function ProjectsGondola({ projects }: ProjectsGondolaProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [swingDeg, setSwingDeg] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "start 28%"],
  });
  const smoothArrival = useSpring(sectionProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });
  const cableArrivalX = useTransform(smoothArrival, [0, 1], [86, 0]);
  const dragStateRef = useRef<{
    isDown: boolean;
    moved: boolean;
    startX: number;
    scrollLeft: number;
  }>({ isDown: false, moved: false, startX: 0, scrollLeft: 0 });

  const swingPhysicsRef = useRef({
    lastScrollLeft: 0,
    angle: 0,
    angVel: 0,
  });

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return projects.items;
    return projects.items.filter((item) => item.category === selectedCategory);
  }, [projects.items, selectedCategory]);

  const countsByCategory = useMemo(() => {
    const map = new Map<"All" | ProjectCategory, number>();
    map.set("All", projects.items.length);
    for (const cat of projects.categories) {
      if (cat !== "All") {
        map.set(
          cat,
          projects.items.filter((p) => p.category === cat).length
        );
      }
    }
    return map;
  }, [projects.categories, projects.items]);

  // Damped pendulum spring loop for ski-lift cable swing
  useEffect(() => {
    if (shouldReduceMotion) return;
    let rafId = 0;

    const tick = () => {
      const st = swingPhysicsRef.current;
      // Spring force toward 0deg + damping
      const springForce = -0.11 * st.angle;
      st.angVel = (st.angVel + springForce) * 0.86;
      st.angle += st.angVel;

      if (Math.abs(st.angle) > 0.04 || Math.abs(st.angVel) > 0.04) {
        setSwingDeg(Math.max(-10, Math.min(10, st.angle)));
      } else if (st.angle !== 0) {
        st.angle = 0;
        setSwingDeg(0);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject]);

  const scrollTrackBy = (delta: number) => {
    if (!trackRef.current) return;
    swingPhysicsRef.current.angVel += delta > 0 ? -2.2 : 2.2;
    trackRef.current.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;

    const dx = el.scrollLeft - swingPhysicsRef.current.lastScrollLeft;
    swingPhysicsRef.current.lastScrollLeft = el.scrollLeft;
    swingPhysicsRef.current.angVel += Math.max(-2.4, Math.min(2.4, -dx * 0.08));

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollRatio(0);
      return;
    }
    setScrollRatio(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden bg-[var(--bg)] py-20 sm:py-28"
    >
      <div className="portfolio-container">
        <SectionHeading
          watermark={projects.watermark}
          title={projects.title}
          reverseDrift
        />

        {/* Category Filter Pills + Desktop Prev/Next Buttons */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {projects.categories.map((cat, idx) => {
              const isSelected = selectedCategory === cat;
              const count = countsByCategory.get(cat) ?? 0;
              const badgeColor =
                idx % 3 === 0
                  ? "#FF4FD8"
                  : idx % 3 === 1
                  ? "#2EF2E0"
                  : "#9B7BFF";

              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  style={{ touchAction: "manipulation" }}
                  onClick={() => {
                    setSelectedCategory(cat);
                    swingPhysicsRef.current.angVel += 2.6;
                    if (trackRef.current) {
                      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
                    }
                  }}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-[2.5px] border-[#02122F] px-4 py-1.5 font-display text-xs sm:text-sm font-extrabold transition-[transform,background-color,box-shadow] duration-150 ${
                    isSelected
                      ? "bg-[#3DFFA2] text-[#02122F] shadow-[4px_4px_0_#FF4FD8] -translate-y-0.5"
                      : "bg-[var(--surface-elevated)] text-[var(--text)] shadow-[3px_3px_0_#9B7BFF] hover:-translate-y-0.5"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    style={{
                      backgroundColor: isSelected ? "#FFFFFF" : badgeColor,
                    }}
                    className="inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-[#02122F] px-1.5 text-[0.7rem] font-black tabular-nums text-[#02122F]"
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              aria-label="Scroll to previous project gondola"
              onClick={() => scrollTrackBy(-348)}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-[#02122F] bg-[var(--surface-elevated)] text-[var(--text)] shadow-[3px_3px_0_#2EF2E0] transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
            >
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Scroll to next project gondola"
              onClick={() => scrollTrackBy(348)}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-[#02122F] bg-[#3DFFA2] text-[#02122F] shadow-[3px_3px_0_#FF4FD8] transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
            >
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Overhead Ski-Lift Steel Cable + Velocity-Swinging Gondola Track */}
      <div className="relative mt-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14px] z-0 h-[3px] bg-[#223247] dark:bg-[#8BA3C5]/75"
        />

        <motion.div
          ref={trackRef}
          tabIndex={0}
          aria-label="Featured projects ski-lift carousel — use arrow keys or drag to scroll"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scrollTrackBy(348);
            if (e.key === "ArrowLeft") scrollTrackBy(-348);
          }}
          style={shouldReduceMotion ? undefined : { x: cableArrivalX }}
          onScroll={handleTrackScroll}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || !trackRef.current) return;
            dragStateRef.current = {
              isDown: true,
              moved: false,
              startX: e.pageX - trackRef.current.offsetLeft,
              scrollLeft: trackRef.current.scrollLeft,
            };
          }}
          onPointerUp={() => {
            dragStateRef.current.isDown = false;
          }}
          onPointerLeave={() => {
            dragStateRef.current.isDown = false;
          }}
          onPointerMove={(e) => {
            if (!dragStateRef.current.isDown || !trackRef.current) return;
            const x = e.pageX - trackRef.current.offsetLeft;
            if (Math.abs(x - dragStateRef.current.startX) > 6) {
              dragStateRef.current.moved = true;
            }
            e.preventDefault();
            const walk = (x - dragStateRef.current.startX) * 1.25;
            trackRef.current.scrollLeft =
              dragStateRef.current.scrollLeft - walk;
          }}
          className="no-scrollbar relative z-10 flex snap-x snap-mandatory gap-6 sm:gap-8 overflow-x-auto px-4 sm:px-[max(24px,calc((100vw-1160px)/2+24px))] pb-10 pt-1 cursor-grab active:cursor-grabbing"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((project, carIdx) => {
              const accentHex = AURORA_HEX[project.accent];
              return (
                <motion.article
                  key={project.id}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.94 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }
                  }
                  transition={{
                    duration: 0.35,
                    delay: Math.min(carIdx * 0.045, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    transformOrigin: "top center",
                    rotate: shouldReduceMotion ? 0 : swingDeg,
                  }}
                  className="flex w-[min(82vw,306px)] sm:w-[316px] shrink-0 snap-start flex-col items-center"
                >
                  {/* Ski-Lift Cable Grip Wheels */}
                  <div aria-hidden="true" className="flex flex-col items-center">
                    <div className="flex items-center gap-1.5">
                      <span className="h-3 w-3 rounded-full border-2 border-[#02122F] bg-[#0B1F3A]" />
                      <span className="h-3 w-3 rounded-full border-2 border-[#02122F] bg-[#0B1F3A]" />
                    </div>
                    <div
                      style={{ backgroundColor: accentHex }}
                      className="-mt-0.5 h-2 w-8 rounded-full border border-[#02122F]"
                    />
                    <div className="h-5 w-[3px] bg-[#223247] dark:bg-[#A9C6E0]" />
                    <div className="h-1.5 w-14 rounded-t-md bg-[#223247] dark:bg-[#A9C6E0]" />
                  </div>

                  {/* Gondola Cabin */}
                  <div
                    style={{ boxShadow: `7px 7px 0 ${accentHex}` }}
                    className="group flex h-full w-full flex-col overflow-hidden rounded-[26px] rounded-b-[18px] border-[3px] border-[#02122F] bg-[var(--surface-elevated)] transition-transform duration-200 hover:-translate-y-1.5"
                  >
                    {/* Dark Roof Header */}
                    <div
                      style={{ borderTop: `4px solid ${accentHex}` }}
                      className="flex items-center justify-between bg-[#0B1F3A] px-4 py-3 text-white"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          style={{ backgroundColor: accentHex }}
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#02122F] text-[0.68rem] font-black text-[#02122F]"
                        >
                          ★
                        </span>
                        <span className="truncate font-display text-xs font-bold text-[#EAF2FA]">
                          {project.category}
                        </span>
                      </div>
                      <span className="font-display text-sm font-extrabold tabular-nums text-[#8BA3C5]">
                        {project.indexLabel}
                      </span>
                    </div>

                    {/* Glazed Cabin Body */}
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        {/* Interactive Glazed Window Button with Emil clip-path Curtain Reveal */}
                        <motion.button
                          type="button"
                          initial={
                            shouldReduceMotion
                              ? false
                              : { clipPath: "inset(0 0 100% 0)" }
                          }
                          whileInView={
                            shouldReduceMotion
                              ? undefined
                              : { clipPath: "inset(0 0 0% 0)" }
                          }
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{
                            duration: 0.55,
                            delay: Math.min(carIdx * 0.06, 0.28),
                            ease: [0.23, 1, 0.32, 1],
                          }}
                          onClick={() => {
                            if (!dragStateRef.current.moved) {
                              setActiveProject(project);
                            }
                          }}
                          aria-label={`Inspect ${project.title} preview`}
                          className="group/win relative mb-4 block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border-2 border-[#02122F] bg-[#081C38] text-left active:scale-[0.98]"
                        >
                          <Image
                            src={project.image}
                            alt={project.imageAlt}
                            fill
                            sizes="316px"
                            className="object-cover transition-transform duration-300 group-hover/win:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.28)_0%,transparent_42%)]"
                          />
                          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-[#02122F] bg-[#3DFFA2] px-2.5 py-0.5 font-display text-[0.68rem] font-extrabold text-[#02122F] opacity-0 transition-opacity duration-150 group-hover/win:opacity-100">
                            <Expand aria-hidden="true" className="h-3 w-3" />
                            Preview
                          </span>
                        </motion.button>

                        <div className="flex items-center justify-between gap-2 text-[0.72rem] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          <span>{project.createdDate}</span>
                          <span>· {project.duration}</span>
                        </div>

                        <h3 className="mt-1 font-display text-[1.14rem] font-extrabold leading-snug text-[var(--text)]">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-[0.87rem] leading-[1.58] text-[var(--text-muted)]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-[var(--border)] pt-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag, tIdx) => {
                            const chipColors = [
                              "#2EF2E0",
                              "#3DFFA2",
                              "#FF4FD8",
                            ] as const;
                            const chipBg =
                              chipColors[tIdx % chipColors.length] ?? "#2EF2E0";
                            return (
                              <span
                                key={tag}
                                translate="no"
                                style={{
                                  backgroundColor: chipBg,
                                  transform: `rotate(${
                                    CHIP_ROTATIONS[tIdx % CHIP_ROTATIONS.length]
                                  }deg)`,
                                }}
                                className="inline-block rounded-full border-2 border-[#02122F] px-2.5 py-0.5 font-display text-[0.72rem] font-extrabold text-[#02122F] shadow-[2px_2px_0_#02122F]"
                              >
                                {tag}
                              </span>
                            );
                          })}
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.links.map((link, lIdx) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border-2 border-[#02122F] px-3.5 py-1.5 font-display text-xs font-extrabold transition-transform duration-150 hover:-translate-y-0.5 ${
                                lIdx === 0
                                  ? "bg-[#0B1F3A] text-white dark:bg-[#3DFFA2] dark:text-[#02122F]"
                                  : "bg-[var(--bg2)] text-[var(--text)]"
                              }`}
                            >
                              <ActionIcon kind={link.kind} />
                              <span>{link.label}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Cableway Progress Rail & Swipe Hint */}
      <div className="portfolio-container mt-2">
        <div
          aria-hidden="true"
          className="h-1.5 w-full overflow-hidden rounded-full bg-[#02122F]/12 dark:bg-white/12"
        >
          <div
            style={{
              width: `${Math.max(18, Math.round(scrollRatio * 100))}%`,
            }}
            className="h-full rounded-full bg-gradient-to-r from-[#0096A8] via-[#2EF2E0] to-[#3DFFA2] transition-[width] duration-150"
          />
        </div>
        <p className="mt-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
          <Hand
            aria-hidden="true"
            className="h-3.5 w-3.5 text-[#0096A8] dark:text-[#2EF2E0]"
          />
          <span>{projects.swipeHint}</span>
        </p>
      </div>

      {/* Interactive Project Lightbox Modal */}
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setActiveProject(null)}
            style={{ overscrollBehavior: "contain" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#02122F]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={
                shouldReduceMotion ? false : { scale: 0.92, y: 18 }
              }
              animate={{ scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border-[4px] border-[#02122F] bg-[var(--surface-elevated)] shadow-[10px_10px_0_#3DFFA2]"
            >
              <div className="flex items-center justify-between bg-[#0B1F3A] px-5 py-3.5 text-white">
                <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#2EF2E0]">
                  {activeProject.indexLabel} · {activeProject.category}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project preview"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#02122F] bg-[#FF4FD8] text-[#02122F]"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border-2 border-[#02122F] bg-[#081C38]">
                  <Image
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    fill
                    sizes="(max-width: 768px) 95vw, 640px"
                    className="object-contain"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <h3
                    id="project-modal-title"
                    className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text)]"
                  >
                    {activeProject.title}
                  </h3>
                  <span className="rounded-full border-2 border-[#02122F] bg-[#9B7BFF] px-3 py-0.5 font-display text-xs font-extrabold text-[#02122F]">
                    {activeProject.createdDate} · {activeProject.duration}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {activeProject.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {activeProject.links.map((link, idx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border-[2.5px] border-[#02122F] px-5 py-2 font-display text-xs sm:text-sm font-extrabold shadow-[3px_3px_0_#02122F] transition-transform duration-150 hover:-translate-y-0.5 ${
                        idx === 0
                          ? "bg-[#3DFFA2] text-[#02122F]"
                          : "bg-[#2EF2E0] text-[#02122F]"
                      }`}
                    >
                      <ActionIcon kind={link.kind} />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
