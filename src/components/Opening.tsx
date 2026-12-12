"use client";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";

/**
 * Brief opening invitation (~2 seconds). The timeline is pure CSS, so it ends on its own
 * even before JavaScript loads. Skipped for returning visitors, deep links and reduced motion
 * (decided by an inline script in <head> before first paint).
 */
export function Opening() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem("pr-intro-seen", "1");
    } catch {}
    const el = ref.current;
    if (!el) return;
    const skip = () => el.classList.add("is-leaving");
    const onKey = (e: KeyboardEvent) => (e.key === "Escape" || e.key === "Enter") && skip();
    document.addEventListener("keydown", onKey, { once: true });
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div ref={ref} className="opening linen" aria-hidden="true">
      <div className="flex flex-col items-center px-6 text-center">
        <div className="o-mono">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny pre-sized file, painted first */}
          <img src="/brand/logo-360.webp" alt="" width={176} height={176} className="h-36 w-36 md:h-44 md:w-44" fetchPriority="high" decoding="sync" />
        </div>
        <svg viewBox="0 0 300 10" className="mt-2 h-2.5 w-56" aria-hidden="true">
          <path className="thread" pathLength={1} d="M2 5C60 1 100 9 150 5S240 1 298 5" />
        </svg>
        <p className="o-line font-display mt-5 text-xl italic text-muted md:text-2xl" style={{ ["--d" as string]: "0.55s" }}>
          {site.lines.opening}
        </p>
        <p className="o-line font-display mt-2 text-4xl text-forest md:text-5xl" style={{ ["--d" as string]: "0.85s" }}>
          {site.couple.displayName}
        </p>
        <p className="o-line eyebrow mt-4" style={{ ["--d" as string]: "1.15s" }}>
          {site.dates.short}
        </p>
      </div>
      <button
        type="button"
        tabIndex={-1}
        onClick={() => ref.current?.classList.add("is-leaving")}
        className="absolute bottom-8 right-6 min-h-11 px-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-muted underline-offset-4 hover:underline"
      >
        Skip
      </button>
    </div>
  );
}
