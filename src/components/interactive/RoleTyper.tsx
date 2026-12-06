"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface RoleTyperProps {
  readonly roles: readonly string[];
}

export function RoleTyper({ roles }: RoleTyperProps) {
  const shouldReduceMotion = useReducedMotion();
  const primaryRole = roles[0] ?? "Junior Full-Stack Developer";

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(primaryRole);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || roles.length <= 1) {
      setDisplayed(primaryRole);
      return;
    }

    const currentFull = roles[roleIndex % roles.length] ?? primaryRole;

    let delay = isDeleting ? 38 : 68;
    if (!isDeleting && displayed === currentFull) {
      delay = 2100;
    } else if (isDeleting && displayed.length === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayed === currentFull) {
        setIsDeleting(true);
      } else if (isDeleting && displayed.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (isDeleting) {
        setDisplayed(currentFull.slice(0, displayed.length - 1));
      } else {
        setDisplayed(currentFull.slice(0, displayed.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayed, isDeleting, primaryRole, roleIndex, roles, shouldReduceMotion]);

  return (
    <p
      aria-label={roles.join(" · ")}
      className="font-display text-lg sm:text-xl md:text-[1.35rem] font-bold tracking-tight text-[#2EF2E0] min-h-[1.9rem]"
    >
      <span aria-hidden="true">
        {shouldReduceMotion ? primaryRole : displayed}
      </span>
      <span
        aria-hidden="true"
        className="animate-caret ml-0.5 inline-block h-[1.1em] w-[3px] translate-y-[2px] bg-[#FF4FD8]"
      />
    </p>
  );
}
