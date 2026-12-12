"use client";
import { useEffect, useRef } from "react";

/** A fine gold line that fills as the guest reads through the chapters. Lightweight: one rAF-throttled scroll listener. */
export function StoryThread() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = parent.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute bottom-0 left-5 top-0 w-px md:left-10 lg:left-1/2" style={{ ["--p" as string]: 0 }}>
      <div className="absolute inset-0 bg-sage/60" />
      <div className="absolute inset-x-0 top-0 h-full origin-top bg-gold" style={{ transform: "scaleY(var(--p))" }} />
    </div>
  );
}
