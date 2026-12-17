"use client";

import { useEffect } from "react";

/**
 * Reveals every element marked with `data-reveal="left|right|up|zoom"` when it
 * scrolls into view (once). Optional `data-reveal-delay="1|2|3|4"` staggers it.
 * Styles live in app/globals.css. Content stays visible without JS and for
 * users who prefer reduced motion.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    for (const el of els) {
      // Already scrolled past (e.g. reload mid-page) — just show it.
      if (el.getBoundingClientRect().bottom < 0) el.setAttribute("data-revealed", "");
      else io.observe(el);
    }
    root.classList.add("reveal-on");

    return () => {
      io.disconnect();
      root.classList.remove("reveal-on");
    };
  }, []);

  return null;
}
