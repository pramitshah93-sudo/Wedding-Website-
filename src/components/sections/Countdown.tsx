"use client";
import Link from "next/link";
import { milestones, events, effective } from "@/content/events";
import { venues } from "@/content/venues";
import { phaseAt, remaining } from "@/lib/time";
import { useNow } from "@/lib/useNow";
import { site } from "@/content/site";

function Unit({ value, label }: { value: number | null; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-display tabular-nums lining-nums text-[3.2rem] font-light leading-none text-ivory sm:text-7xl md:text-[5.5rem]" aria-hidden="true">
        {value === null ? "··" : String(value).padStart(2, "0")}
      </span>
      <span className="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#e2c896]">{label}</span>
    </div>
  );
}

/** "Forever Begins Soon" — shown only before the celebrations. */
export function Countdown() {
  const now = useNow(1000);
  if (now !== null && phaseAt(now).kind !== "before") return null;
  const r = now === null ? null : remaining(milestones.celebrationsBegin, now);
  const sep = <span className="font-display pt-3 text-3xl font-light text-gold md:pt-6 md:text-5xl" aria-hidden="true">·</span>;
  return (
    <section id="countdown" aria-labelledby="countdown-title" className="forest relative overflow-hidden px-5 py-20 text-center md:py-28">
      <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="draw absolute inset-x-0 top-10 h-24 w-full opacity-70">
        <path className="thread" pathLength={1} d="M-10 80C200 20 380 110 600 60S1000 10 1210 70" />
      </svg>
      <p className="eyebrow eyebrow-light relative">The celebrations begin on {site.dates.day1.label}</p>
      <h2 id="countdown-title" className="font-display relative mt-5 text-4xl italic md:text-6xl">
        Forever Begins Soon
      </h2>
      <div className="relative mx-auto mt-12 flex max-w-3xl items-start justify-center gap-3 sm:gap-6 md:gap-10" role="timer" aria-live="off">
        <Unit value={r?.days ?? null} label="Days" />
        {sep}
        <Unit value={r?.hours ?? null} label="Hours" />
        {sep}
        <Unit value={r?.minutes ?? null} label="Minutes" />
        <span className="hidden sm:contents">
          {sep}
          <Unit value={r?.seconds ?? null} label="Seconds" />
        </span>
      </div>
      {r && (
        <p className="sr-only">
          {r.days} days, {r.hours} hours and {r.minutes} minutes until the celebrations begin.
        </p>
      )}
      <p className="relative mt-12 text-base text-ivory/80">
        {events[0].title} · {effective(events[0]).time} · {venues[events[0].venueId].name}{" "}
        <Link href="/schedule" className="link-quiet ml-1 whitespace-nowrap text-ivory">
          Full programme →
        </Link>
      </p>
    </section>
  );
}
