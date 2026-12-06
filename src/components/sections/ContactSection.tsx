"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import type { PortfolioData } from "@/data/portfolio";
import { AURORA_HEX } from "@/components/ui/AuroraHelpers";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollScrubReveal } from "@/components/ui/ScrollScrubReveal";

interface ContactSectionProps {
  readonly identity: PortfolioData["identity"];
  readonly contact: PortfolioData["contact"];
}

export function ContactSection({ identity, contact }: ContactSectionProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [fieldError, setFieldError] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const senderName = nameRef.current?.value.trim() ?? "";
    const senderEmail = emailRef.current?.value.trim() ?? "";
    const subject = subjectRef.current?.value.trim() ?? "";
    const message = messageRef.current?.value.trim() ?? "";

    if (!senderName) {
      setFieldError("Please enter your name so I know who is reaching out.");
      nameRef.current?.focus();
      return;
    }
    if (!senderEmail || !senderEmail.includes("@")) {
      setFieldError("Please enter a valid email address (e.g. name@domain.com).");
      emailRef.current?.focus();
      return;
    }
    if (!message) {
      setFieldError("Please include a short message before composing.");
      messageRef.current?.focus();
      return;
    }

    setFieldError("");
    const finalSubject = subject || `Portfolio Inquiry from ${senderName}`;
    const bodyLines = [
      `Hi Nandio,`,
      ``,
      message,
      ``,
      `— ${senderName} (${senderEmail})`,
    ].join("\n");

    const mailtoHref = `mailto:${identity.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    setStatusMessage(contact.fields.mailtoFeedback);
    window.location.href = mailtoHref;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setStatusMessage(contact.fields.copiedFeedback);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setStatusMessage(`Email: ${identity.email}`);
    }
  };

  const infoRows = [
    {
      id: "email",
      label: "Email",
      value: identity.email,
      href: `mailto:${identity.email}`,
      accent: "#3DFFA2",
      icon: <Mail aria-hidden="true" className="h-4 w-4 text-[#02122F]" />,
    },
    {
      id: "whatsapp",
      label: "WhatsApp / Phone",
      value: identity.phoneDisplay,
      href: identity.whatsappUrl,
      accent: "#2EF2E0",
      icon: <Phone aria-hidden="true" className="h-4 w-4 text-[#02122F]" />,
    },
    {
      id: "location",
      label: "Location",
      value: identity.location,
      accent: "#FF4FD8",
      icon: <MapPin aria-hidden="true" className="h-4 w-4 text-[#02122F]" />,
    },
    {
      id: "cohort",
      label: "Education & Cohort",
      value: `${identity.school} · ${identity.cohort}`,
      accent: "#9B7BFF",
      icon: (
        <GraduationCap aria-hidden="true" className="h-4 w-4 text-[#02122F]" />
      ),
    },
    {
      id: "availability",
      label: "Status",
      value: identity.availability,
      accent: "#3DFFA2",
      icon: <Sparkles aria-hidden="true" className="h-4 w-4 text-[#02122F]" />,
    },
  ] as const;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--bg2)] pt-20 pb-10 sm:pt-28 sm:pb-12"
    >
      <div className="portfolio-container">
        <SectionHeading
          watermark={contact.watermark}
          title={contact.title}
          reverseDrift
        />

        <div className="grid grid-cols-1 gap-9 lg:grid-cols-2 lg:gap-10">
          {/* Left Card: Tilted Aurora-Header Message Form (Matching step_50_shot_9_m375_contact.png) */}
          <ScrollScrubReveal variant="left">
            <div className="overflow-hidden rounded-3xl border-[4px] border-[#02122F] bg-[var(--surface-elevated)] shadow-[10px_10px_0_#2EF2E0] lg:-rotate-[0.9deg] transition-transform duration-200 hover:rotate-0">
              <div
                style={{
                  backgroundImage:
                    "linear-gradient(125deg, #283A6B 0%, #6A46B8 58%, #9E3B98 100%)",
                }}
                className="relative border-b-[4px] border-[#2EF2E0] px-6 py-5 text-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                  className="pointer-events-none absolute right-3 top-2 h-12 w-12 text-white/30"
                >
                  <line x1="56" y1="8" x2="18" y2="46" stroke="currentColor" strokeWidth="2" />
                  <line x1="52" y1="24" x2="34" y2="42" stroke="currentColor" strokeWidth="1.5" />
                </svg>

                <p className="font-display text-[0.75rem] font-extrabold uppercase tracking-[0.14em] text-[#3DFFA2]">
                  {contact.formCardEyebrow}
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                  {contact.formCardTitle}
                </h3>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 p-6 sm:p-7"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-display text-xs font-extrabold uppercase tracking-wider text-[var(--text)]"
                  >
                    {contact.fields.nameLabel}
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder={contact.fields.namePlaceholder}
                    className="mt-1.5 w-full min-h-[46px] rounded-xl border-2 border-[#02122F] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/75"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-display text-xs font-extrabold uppercase tracking-wider text-[var(--text)]"
                  >
                    {contact.fields.emailLabel}
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    placeholder={contact.fields.emailPlaceholder}
                    className="mt-1.5 w-full min-h-[46px] rounded-xl border-2 border-[#02122F] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/75"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-display text-xs font-extrabold uppercase tracking-wider text-[var(--text)]"
                  >
                    {contact.fields.subjectLabel}
                  </label>
                  <input
                    ref={subjectRef}
                    id="contact-subject"
                    name="subject"
                    type="text"
                    autoComplete="off"
                    placeholder={contact.fields.subjectPlaceholder}
                    className="mt-1.5 w-full min-h-[46px] rounded-xl border-2 border-[#02122F] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/75"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-display text-xs font-extrabold uppercase tracking-wider text-[var(--text)]"
                  >
                    {contact.fields.messageLabel}
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    autoComplete="off"
                    required
                    placeholder={contact.fields.messagePlaceholder}
                    className="mt-1.5 w-full rounded-xl border-2 border-[#02122F] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/75"
                  />
                </div>

                {fieldError ? (
                  <p
                    role="alert"
                    className="rounded-xl border-2 border-[#02122F] bg-[#FF4FD8]/20 px-3.5 py-2 text-xs font-bold text-[var(--text)]"
                  >
                    {fieldError}
                  </p>
                ) : null}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    style={{ touchAction: "manipulation" }}
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border-[3px] border-[#02122F] bg-gradient-to-r from-[#3DFFA2] to-[#2EF2E0] px-6 py-3 font-display text-sm font-extrabold text-[#02122F] shadow-[4px_4px_0_#FF4FD8] transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <Send aria-hidden="true" className="h-4 w-4" />
                    <span>{contact.fields.submitLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    style={{ touchAction: "manipulation" }}
                    className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border-[3px] border-[#02122F] px-5 py-3 font-display text-xs sm:text-sm font-extrabold shadow-[4px_4px_0_#9B7BFF] transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 active:scale-[0.97] ${
                      copied
                        ? "bg-[#3DFFA2] text-[#02122F]"
                        : "bg-[var(--bg)] text-[var(--text)]"
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0, filter: "blur(2px)", scale: 0.94 }
                          }
                          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                          exit={
                            shouldReduceMotion
                              ? undefined
                              : { opacity: 0, filter: "blur(2px)", scale: 0.94 }
                          }
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Check aria-hidden="true" className="h-4 w-4" />
                          <span>Email Copied!</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0, filter: "blur(2px)", scale: 0.94 }
                          }
                          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                          exit={
                            shouldReduceMotion
                              ? undefined
                              : { opacity: 0, filter: "blur(2px)", scale: 0.94 }
                          }
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy aria-hidden="true" className="h-4 w-4" />
                          <span>{contact.fields.copyLabel}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                <div aria-live="polite" className="min-h-[1.25rem]">
                  {statusMessage ? (
                    <p className="text-xs font-bold text-[#008955] dark:text-[#3DFFA2]">
                      {statusMessage}
                    </p>
                  ) : null}
                </div>
              </form>
            </div>
          </ScrollScrubReveal>

          {/* Right Card: Tilted Reach Me At + Verified Social Channels */}
          <ScrollScrubReveal variant="right">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border-[4px] border-[#02122F] bg-[var(--surface-elevated)] shadow-[10px_10px_0_#FF4FD8] lg:rotate-[0.9deg] transition-transform duration-200 hover:rotate-0">
              <div>
                <div
                  style={{
                    backgroundImage:
                      "linear-gradient(125deg, #162B54 0%, #3E398E 55%, #842E82 100%)",
                  }}
                  className="relative border-b-[4px] border-[#FF4FD8] px-6 py-5 text-white"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 64 64"
                    className="pointer-events-none absolute right-3 top-2 h-12 w-12 text-white/30"
                  >
                    <line x1="56" y1="8" x2="18" y2="46" stroke="currentColor" strokeWidth="2" />
                    <line x1="52" y1="24" x2="34" y2="42" stroke="currentColor" strokeWidth="1.5" />
                  </svg>

                  <p className="font-display text-[0.75rem] font-extrabold uppercase tracking-[0.14em] text-[#FF4FD8]">
                    {contact.infoCardEyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                    {contact.infoCardTitle}
                  </h3>
                </div>

                <ul className="space-y-4 p-6 sm:p-7">
                  {infoRows.map((row, rIdx) => (
                    <motion.li
                      key={row.id}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, x: 16 }
                      }
                      whileInView={
                        shouldReduceMotion ? undefined : { opacity: 1, x: 0 }
                      }
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{
                        duration: 0.3,
                        delay: rIdx * 0.055,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="group flex items-start gap-3.5"
                    >
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 group-hover:rotate-6">
                        <span
                          aria-hidden="true"
                          className="clip-hex absolute inset-0.5 translate-x-[2px] translate-y-[2px] bg-[#02122F]"
                        />
                        <span
                          style={{ backgroundColor: row.accent }}
                          className="clip-hex relative flex h-10 w-10 items-center justify-center"
                        >
                          {row.icon}
                        </span>
                      </div>

                      <div className="min-w-0 pt-0.5">
                        <p className="font-display text-[0.72rem] font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                          {row.label}
                        </p>
                        {"href" in row && row.href ? (
                          <a
                            href={row.href}
                            target={
                              row.href.startsWith("http") ? "_blank" : undefined
                            }
                            rel={
                              row.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="break-all font-display text-sm sm:text-[0.95rem] font-bold text-[var(--text)] underline decoration-[#2EF2E0] decoration-2 underline-offset-4 hover:text-[#007D8C] dark:hover:text-[#3DFFA2]"
                          >
                            {row.value}
                          </a>
                        ) : (
                          <p className="font-display text-sm sm:text-[0.95rem] font-bold text-[var(--text)]">
                            {row.value}
                          </p>
                        )}
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="border-t-2 border-dashed border-[var(--border-accent)] px-6 pb-7 pt-5 sm:px-7">
                <p className="mb-3 font-display text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                  Profiles & Repositories
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {contact.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        backgroundColor: AURORA_HEX[social.accent],
                      }}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border-2 border-[#02122F] px-4 py-1.5 font-display text-xs font-extrabold text-[#02122F] shadow-[3px_3px_0_#02122F] transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollScrubReveal>
        </div>
      </div>
    </section>
  );
}
