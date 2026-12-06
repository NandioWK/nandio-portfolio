"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { NavItem } from "@/data/portfolio";

interface NavbarProps {
  readonly brandWordmark: string;
  readonly brandDot: string;
  readonly items: readonly NavItem[];
}

const THEME_STORAGE_KEY = "nandio_theme";

export function Navbar({ brandWordmark, brandDot, items }: NavbarProps) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "home");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topEntry = visibleEntries[0];
        if (topEntry?.target.id) {
          setActiveId(topEntry.target.id);
        }
      },
      {
        rootMargin: "-24% 0px -54% 0px",
        threshold: [0.05, 0.2, 0.45],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    setIsDark(nextDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // ignore storage restrictions
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center pointer-events-none">
      <nav
        aria-label="Primary"
        className={`pointer-events-auto relative flex items-center justify-between backdrop-blur-md backdrop-saturate-150 transition-[width,height,margin-top,border-radius,background-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "w-full h-[80px] px-4 sm:px-6 border-b border-[var(--border)] bg-[var(--nav-bg)] shadow-[var(--shadow-sm)] lg:mt-3.5 lg:h-[62px] lg:w-[min(95%,980px)] lg:rounded-full lg:border-2 lg:border-[#02122F]/15 dark:lg:border-[#3DFFA2]/25 lg:bg-[var(--nav-pill-bg)] lg:px-6 lg:shadow-[0_14px_38px_rgba(2,18,47,0.18)]"
            : "w-full h-[80px] px-4 sm:px-8 lg:px-14 border-b border-[var(--border)] bg-[var(--nav-bg)]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1160px] items-center justify-between">
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            translate="no"
            className="font-display text-xl sm:text-[1.35rem] font-extrabold tracking-tight text-[var(--text)] transition-transform duration-150 hover:-translate-y-0.5"
          >
            {brandWordmark}
            <span className="text-[#00A86B] dark:text-[#3DFFA2]">{brandDot}</span>
          </a>

          {/* Desktop Navigation Links with Spring layoutId Pill */}
          <ul
            onMouseLeave={() => setHoveredId(null)}
            className="hidden lg:flex items-center gap-1"
          >
            {items.map((item) => {
              const isActive = activeId === item.id;
              const isHovered = hoveredId === item.id && !isActive;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    onMouseEnter={() => setHoveredId(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 inline-flex items-center rounded-full px-3.5 py-1.5 font-display text-[0.88rem] font-bold transition-colors duration-150 ${
                      isActive
                        ? "text-[#02122F]"
                        : "text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : "active-nav-pill"}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full border-2 border-[#02122F] bg-[#3DFFA2] shadow-[3px_3px_0_#FF4FD8]"
                      />
                    ) : null}

                    {isHovered ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-xl bg-[#02122F]/6 dark:bg-white/10"
                      >
                        <span className="absolute inset-x-2.5 bottom-1 h-[2px] rounded-full bg-[#02122F] dark:bg-[#2EF2E0]" />
                      </span>
                    ) : null}

                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: 3D Faceted Hexagonal Theme Switch + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
              style={{ touchAction: "manipulation" }}
              className="group relative flex h-11 w-11 cursor-pointer items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95"
            >
              {/* Faceted Isometric Hexagon SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 44 44"
                className="absolute inset-0 h-11 w-11 drop-shadow-[2px_2px_0_#FF4FD8]"
              >
                <polygon
                  points="22,2 39,12 22,22 5,12"
                  fill={isDark ? "#66FFD2" : "#344968"}
                />
                <polygon
                  points="39,12 39,32 22,42 22,22"
                  fill={isDark ? "#2EF2E0" : "#02122F"}
                />
                <polygon
                  points="5,12 22,22 22,42 5,32"
                  fill={isDark ? "#3DFFA2" : "#182844"}
                />
              </svg>
              <span className="relative z-10 flex items-center justify-center text-white dark:text-[#02122F]">
                {isDark ? (
                  <Sun aria-hidden="true" className="h-4 w-4 stroke-[2.5]" />
                ) : (
                  <Moon aria-hidden="true" className="h-4 w-4 fill-current" />
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              style={{ touchAction: "manipulation" }}
              className="flex lg:hidden h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-2 border-[#02122F] bg-[#3DFFA2] text-[#02122F] shadow-[3px_3px_0_#FF4FD8]"
            >
              {menuOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Icicle Trim (Both Unscrolled Bar & Scrolled Floating Pill) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 960 12"
          preserveAspectRatio="none"
          className={`pointer-events-none hidden lg:block absolute -bottom-3 h-3 text-[#D6E3F0] dark:text-[#1A2C45] ${
            scrolled ? "inset-x-10 w-[calc(100%-80px)] opacity-80" : "inset-x-0 w-full"
          }`}
        >
          <path
            fill="currentColor"
            d="M0,0 L960,0 L960,1 L910,1 L905,10 L900,1 L780,1 L774,12 L768,1 L620,1 L616,8 L612,1 L460,1 L454,11 L448,1 L295,1 L290,9 L285,1 L130,1 L124,12 L118,1 L0,1 Z"
          />
        </svg>
      </nav>

      {/* Animated Mobile Navigation Dropdown Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ overscrollBehavior: "contain" }}
            className="pointer-events-auto fixed inset-x-3 top-[86px] z-40 rounded-2xl border-[3px] border-[#02122F] bg-[var(--surface-elevated)] p-4 shadow-[6px_6px_0_#2EF2E0] lg:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 py-2 font-display text-base font-bold transition-colors duration-150 ${
                        isActive
                          ? "border-2 border-[#02122F] bg-[#3DFFA2] text-[#02122F] shadow-[3px_3px_0_#FF4FD8]"
                          : "text-[var(--text)] hover:bg-[#2EF2E0]/15"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true" className="text-xs opacity-70">
                        ↵
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
