"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Award,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  ImageIcon,
  Search,
  X,
} from "lucide-react";
import type { CertificationSlab, PortfolioData } from "@/data/portfolio";
import { AURORA_HEX } from "@/components/ui/AuroraHelpers";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CertificationsStackProps {
  readonly certifications: PortfolioData["certifications"];
}

const SLAB_TILTS = [-1.1, 0.9, -0.8, 1.0, -0.9, 0.8, -0.6] as const;

function StickyCertCard({
  slab,
  idx,
  reduceMotion,
  onInspect,
}: {
  readonly slab: CertificationSlab;
  readonly idx: number;
  readonly reduceMotion: boolean;
  readonly onInspect: (s: CertificationSlab) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const accentHex = AURORA_HEX[slab.accent];
  const tilt = reduceMotion ? 0 : SLAB_TILTS[idx % SLAB_TILTS.length] ?? 0;
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 18%", "end -25%"],
  });
  const stackScale = useTransform(scrollYProgress, [0, 1], [1, 0.945]);

  return (
    <motion.article
      ref={cardRef}
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setGlarePos({ x, y, active: true });
      }}
      onPointerLeave={() => setGlarePos((prev) => ({ ...prev, active: false }))}
      style={{
        top: `calc(88px + ${idx * 13}px)`,
        boxShadow: `10px 10px 0 ${accentHex}`,
        rotate: tilt,
        scale: reduceMotion ? 1 : stackScale,
      }}
      whileHover={reduceMotion ? undefined : { rotate: 0, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="cert-holo-sheen sticky rounded-3xl border-[4px] border-[#02122F] dark:border-[#3DFFA2]/65 bg-[var(--cert-bg)] p-4 sm:p-6"
    >
      {/* Dynamic Cursor-Tracking Holographic Foil Overlay */}
      {glarePos.active ? (
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle 220px at ${glarePos.x}% ${glarePos.y}%, rgba(61,255,162,0.18), rgba(255,79,216,0.12) 48%, transparent 75%)`,
          }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      ) : null}

      {/* Frosted Glass Corner Shine Lines (Matching Reference Slabs) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="pointer-events-none absolute right-2 top-2 h-12 w-12 text-[#8BA3C5]/40"
      >
        <line x1="58" y1="6" x2="18" y2="46" stroke="currentColor" strokeWidth="1.75" />
        <line x1="54" y1="22" x2="34" y2="42" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="pointer-events-none absolute bottom-2 left-2 h-10 w-10 text-[#8BA3C5]/35"
      >
        <line x1="8" y1="56" x2="42" y2="22" stroke="currentColor" strokeWidth="1.75" />
      </svg>

      <div className="relative z-10 grid grid-cols-[74px_1fr] sm:grid-cols-[118px_1fr_auto_auto] items-center gap-4 sm:gap-6">
        {/* 4:3 Localized Certificate Cover Button (Opens Issuer Modal) */}
        <button
          type="button"
          onClick={() => onInspect(slab)}
          aria-label={`Inspect ${slab.issuer} certificates`}
          className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border-2 border-[#02122F] bg-[#081C38]"
        >
          <Image
            src={slab.previewImage}
            alt={slab.previewAlt}
            fill
            sizes="(max-width: 640px) 74px, 118px"
            className="object-cover transition-transform duration-200 group-hover:scale-105"
          />
        </button>

        {/* Issuer & Headline */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#007D8C] dark:text-[#2EF2E0]">
              {slab.issuer}
            </span>
            <button
              type="button"
              onClick={() => onInspect(slab)}
              style={{ backgroundColor: accentHex }}
              className="inline-flex cursor-pointer items-center rounded-full border border-[#02122F] px-2.5 py-0.5 font-display text-[0.68rem] font-black text-[#02122F] transition-transform duration-150 hover:scale-105"
            >
              {slab.count} {slab.count === 1 ? "Cert" : "Certs"} ↗
            </button>
          </div>

          <h3 className="mt-1 font-display text-base sm:text-[1.14rem] font-extrabold leading-snug text-[var(--text)]">
            {slab.headline}
          </h3>

          <div className="mt-2 hidden sm:flex flex-wrap gap-1.5">
            {slab.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-[var(--border)] bg-[var(--bg2)] px-2 py-0.5 text-[0.7rem] font-semibold text-[var(--text-muted)]"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-2 flex items-center gap-2 sm:hidden">
            <span className="inline-block -rotate-1 rounded-full border-2 border-[#02122F] bg-[#9B7BFF] px-2.5 py-0.5 font-display text-[0.7rem] font-extrabold text-[#02122F] shadow-[2px_2px_0_#02122F]">
              {slab.issuedRange}
            </span>
          </div>
        </div>

        {/* Desktop Rotated Violet Date Pill */}
        <div className="hidden sm:block">
          <span className="inline-block -rotate-2 rounded-full border-2 border-[#02122F] bg-[#9B7BFF] px-3.5 py-1 font-display text-xs font-extrabold text-[#02122F] shadow-[2px_2px_0_#02122F]">
            {slab.issuedRange}
          </span>
        </div>

        {/* Desktop Spinning Foil Seal */}
        <a
          href={slab.primaryCredentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify ${slab.issuer} credential`}
          title={`Open ${slab.issuer} certificate`}
          className="hidden sm:flex relative h-12 w-12 items-center justify-center transition-transform duration-150 hover:scale-110"
        >
          <span
            aria-hidden="true"
            style={{ backgroundColor: accentHex }}
            className="animate-seal-spin absolute inset-0 rounded-full border-2 border-dashed border-[#02122F]"
          />
          <Award
            aria-hidden="true"
            className="relative z-10 h-5 w-5 text-[#02122F]"
          />
        </a>
      </div>
    </motion.article>
  );
}

export function CertificationsStack({
  certifications,
}: CertificationsStackProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [issuerFilter, setIssuerFilter] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [inspectedSlab, setInspectedSlab] = useState<CertificationSlab | null>(
    null
  );

  useEffect(() => {
    if (!inspectedSlab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectedSlab(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspectedSlab]);

  const allCertificates = useMemo(
    () => certifications.slabs.flatMap((slab) => slab.items),
    [certifications.slabs]
  );

  const filteredCertificates = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return allCertificates.filter((cert) => {
      const matchesIssuer =
        issuerFilter === "All" ||
        certifications.slabs
          .find((s) => s.id === issuerFilter)
          ?.items.some((i) => i.id === cert.id);
      if (!matchesIssuer) return false;
      if (!trimmed) return true;
      return (
        cert.title.toLowerCase().includes(trimmed) ||
        cert.originalTitle.toLowerCase().includes(trimmed) ||
        cert.issuer.toLowerCase().includes(trimmed)
      );
    });
  }, [allCertificates, certifications.slabs, issuerFilter, query]);

  return (
    <section
      id="certifications"
      className="relative bg-[var(--bg)] py-20 sm:py-28"
    >
      <div className="portfolio-container">
        <SectionHeading
          watermark={certifications.watermark}
          title={certifications.title}
          subtitle={certifications.subtitle}
        />

        {/* 7 Sticky Stacking Issuer Slabs */}
        <div className="relative space-y-6 sm:space-y-7 pb-4">
          {certifications.slabs.map((slab, idx) => (
            <StickyCertCard
              key={slab.id}
              slab={slab}
              idx={idx}
              reduceMotion={shouldReduceMotion}
              onInspect={setInspectedSlab}
            />
          ))}
        </div>

        {/* Complete 42-Certificate Interactive Directory Drawer */}
        <div className="mt-14 flex flex-col items-center">
          <button
            type="button"
            aria-expanded={directoryOpen}
            aria-controls="all-certificates-directory"
            style={{ touchAction: "manipulation" }}
            onClick={() => setDirectoryOpen((prev) => !prev)}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full border-[3px] border-[#02122F] bg-[#3DFFA2] px-7 py-3 font-display text-sm sm:text-base font-extrabold text-[#02122F] shadow-[5px_5px_0_#FF4FD8] transition-transform duration-150 hover:-translate-y-0.5"
          >
            <span>
              {directoryOpen
                ? certifications.collapseAllLabel
                : `${certifications.browseAllLabel} (${allCertificates.length})`}
            </span>
            {directoryOpen ? (
              <ChevronUp aria-hidden="true" className="h-4 w-4" />
            ) : (
              <ChevronDown aria-hidden="true" className="h-4 w-4" />
            )}
          </button>

          {directoryOpen ? (
            <div
              id="all-certificates-directory"
              className="mt-8 w-full rounded-3xl border-[4px] border-[#02122F] bg-[var(--surface-elevated)] p-5 sm:p-7 shadow-[8px_8px_0_#2EF2E0]"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1 max-w-md">
                  <label htmlFor="cert-search-input" className="sr-only">
                    Search 42 verified certificates
                  </label>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  />
                  <input
                    id="cert-search-input"
                    type="search"
                    name="certSearch"
                    autoComplete="off"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter by title or topic (e.g. React, Cloud, SOLID)…"
                    className="w-full min-h-[44px] rounded-xl border-2 border-[#02122F] bg-[var(--bg)] pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    aria-pressed={issuerFilter === "All"}
                    onClick={() => setIssuerFilter("All")}
                    className={`min-h-[36px] cursor-pointer rounded-full border-2 border-[#02122F] px-3 py-1 font-display text-xs font-extrabold ${
                      issuerFilter === "All"
                        ? "bg-[#2EF2E0] text-[#02122F]"
                        : "bg-[var(--bg)] text-[var(--text-muted)]"
                    }`}
                  >
                    All ({allCertificates.length})
                  </button>
                  {certifications.slabs.map((slab) => (
                    <button
                      key={slab.id}
                      type="button"
                      aria-pressed={issuerFilter === slab.id}
                      onClick={() => setIssuerFilter(slab.id)}
                      className={`min-h-[36px] cursor-pointer rounded-full border-2 border-[#02122F] px-3 py-1 font-display text-xs font-extrabold ${
                        issuerFilter === slab.id
                          ? "bg-[#3DFFA2] text-[#02122F]"
                          : "bg-[var(--bg)] text-[var(--text-muted)]"
                      }`}
                    >
                      {slab.issuer.split(" ")[0]} ({slab.count})
                    </button>
                  ))}
                </div>
              </div>

              {filteredCertificates.length === 0 ? (
                <p className="mt-6 rounded-2xl border-2 border-dashed border-[var(--border-accent)] p-6 text-center text-sm text-[var(--text-muted)]">
                  No certificates matched that filter. Clear the search field or select “All” to view all 42 credentials.
                </p>
              ) : (
                <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {filteredCertificates.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex items-start justify-between gap-3 rounded-2xl border-2 border-[#02122F] bg-[var(--bg)] p-3.5"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-sm font-extrabold leading-snug text-[var(--text)]">
                          {cert.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                          {cert.issuer} · {cert.issuedDate}
                        </p>
                        <p className="mt-0.5 truncate text-[0.7rem] italic text-[var(--text-muted)]/85">
                          Original: {cert.originalTitle}
                        </p>
                      </div>

                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${cert.title} (${cert.format})`}
                        className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-xl border-2 border-[#02122F] bg-[#2EF2E0] px-2.5 py-1 font-display text-xs font-extrabold text-[#02122F] transition-transform duration-150 hover:-translate-y-0.5"
                      >
                        {cert.format === "PDF" ? (
                          <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                        ) : (
                          <ImageIcon aria-hidden="true" className="h-3.5 w-3.5" />
                        )}
                        <span>{cert.format}</span>
                        <ExternalLink aria-hidden="true" className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {/* Issuer Certificate Collection Lightbox Modal */}
      <AnimatePresence>
        {inspectedSlab ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setInspectedSlab(null)}
            style={{ overscrollBehavior: "contain" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#02122F]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.92, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border-[4px] border-[#02122F] bg-[var(--surface-elevated)] shadow-[10px_10px_0_#FF4FD8]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-[#02122F] bg-[#0B1F3A] px-5 py-3.5 text-white">
                <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#3DFFA2]">
                  {inspectedSlab.issuer} · {inspectedSlab.count}{" "}
                  {inspectedSlab.count === 1 ? "Certificate" : "Certificates"}
                </span>
                <button
                  type="button"
                  onClick={() => setInspectedSlab(null)}
                  aria-label="Close certificate collection preview"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#02122F] bg-[#FF4FD8] text-[#02122F]"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[#02122F] bg-[#081C38]">
                  <Image
                    src={inspectedSlab.previewImage}
                    alt={inspectedSlab.previewAlt}
                    fill
                    sizes="(max-width: 768px) 95vw, 620px"
                    className="object-contain"
                  />
                </div>

                <h3
                  id="cert-modal-title"
                  className="mt-4 font-display text-xl font-extrabold text-[var(--text)]"
                >
                  {inspectedSlab.headline}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {inspectedSlab.items.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#02122F] bg-[var(--bg)] p-3"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[var(--text)]">
                          {cert.title}
                        </p>
                        <p className="truncate text-xs text-[var(--text-muted)]">
                          {cert.originalTitle} · {cert.issuedDate}
                        </p>
                      </div>
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-xl border-2 border-[#02122F] bg-[#3DFFA2] px-3 py-1 font-display text-xs font-extrabold text-[#02122F]"
                      >
                        <span>Open {cert.format}</span>
                        <ExternalLink aria-hidden="true" className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
