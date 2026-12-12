"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { published, type Photo } from "@/content/photos";

const aspects = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[2/3]", "aspect-[4/5]", "aspect-[3/4]", "aspect-[5/6]"];

export function Gallery() {
  const all = useMemo(() => published(), []);
  const categories = useMemo(() => [...new Set(all.map((p) => p.category))], [all]);
  const [cat, setCat] = useState<string>("All");
  const list = cat === "All" ? all : all.filter((p) => p.category === cat);
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = (i: number, el: HTMLElement) => {
    opener.current = el;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) {
      d.close();
      opener.current?.focus();
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [index, step]);

  const current: Photo | null = index === null ? null : list[index];

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="reveal eyebrow">Every Little Moment, Archived</p>
        <h2 id="gallery-title" className="reveal font-display mt-5 text-[2.6rem] leading-tight text-forest md:text-6xl">
          The Moments That Made Us
        </h2>
      </div>

      {categories.length > 1 && (
        <div className="mx-auto mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter photographs">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`min-h-10 rounded-full border px-4 text-[0.75rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                cat === c ? "border-forest bg-forest text-ivory" : "border-forest/20 text-muted hover:text-forest"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <ul className="mx-auto mt-12 max-w-6xl columns-2 gap-3 sm:gap-5 md:columns-3 md:gap-7">
        {list.map((p, i) => (
          <li key={p.id} className={`mb-3 break-inside-avoid sm:mb-5 md:mb-7 ${i === 1 ? "md:mt-16" : ""}`}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className={`reveal-photo group relative block w-full overflow-hidden rounded-[2px] ${aspects[i % aspects.length]}`}
              aria-label={`Open photograph: ${p.title}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 30vw, 46vw" quality={70} className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]" style={{ objectPosition: p.focal }} />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/55 to-transparent px-4 pb-3 pt-10 text-left text-[0.8rem] font-medium tracking-wide text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                {p.title}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p className="reveal font-display mx-auto mt-10 max-w-lg text-center text-xl italic text-muted">
        More memories will find their way here as the celebrations approach.
      </p>

      <dialog
        ref={dialog}
        onClose={close}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-charcoal/95 p-0 text-ivory backdrop:bg-charcoal/80"
        aria-label="Photograph viewer"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-sm text-ivory/80" aria-live="polite">
                {index! + 1} / {list.length} · {current.title}
              </p>
              <button type="button" onClick={close} className="min-h-11 px-3 text-sm font-semibold uppercase tracking-[0.2em]" autoFocus>
                Close
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={80} className="object-contain p-2 md:p-8" />
            </div>
            <div className="flex justify-between px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
              <button type="button" onClick={() => step(-1)} className="min-h-12 px-4 text-sm font-semibold uppercase tracking-[0.2em]" aria-label="Previous photograph">
                ← Prev
              </button>
              <button type="button" onClick={() => step(1)} className="min-h-12 px-4 text-sm font-semibold uppercase tracking-[0.2em]" aria-label="Next photograph">
                Next →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
