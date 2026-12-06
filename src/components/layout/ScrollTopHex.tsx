"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollTopHex() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 440);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll back to top"
      title="Back to top"
      style={{ touchAction: "manipulation" }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-30 flex h-12 w-12 cursor-pointer items-center justify-center"
    >
      <span
        aria-hidden="true"
        className="clip-hex absolute inset-0.5 translate-x-[3px] translate-y-[3px] bg-[#3DFFA2] transition-transform duration-150 group-hover:translate-x-[4px] group-hover:translate-y-[4px]"
      />
      <span className="clip-hex relative flex h-11 w-11 items-center justify-center bg-[#FF4FD8] text-[#02122F] transition-transform duration-150 group-hover:-translate-y-0.5">
        <ArrowUp aria-hidden="true" className="h-5 w-5 stroke-[2.75]" />
      </span>
    </button>
  );
}
