import Image from "next/image";
import { site } from "@/content/site";
import { ShareButton } from "../Share";

export function Closing() {
  return (
    <section aria-labelledby="closing-title" className="relative overflow-hidden px-5 py-28 text-center md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush/50 blur-3xl" />
      <div className="relative mx-auto max-w-2xl">
        <h2 id="closing-title" className="sr-only">With love</h2>
        <p className="reveal font-display text-[1.75rem] leading-snug text-forest md:text-[2.3rem]">
          From different cities, different traditions and different beginnings, we found a story that became ours.
        </p>
        <p className="reveal font-display mt-6 text-[1.75rem] italic leading-snug text-rose-ink md:text-[2.3rem]" style={{ ["--d" as string]: "0.15s" }}>
          And now, with your love and blessings, we are ready to write its most beautiful chapter.
        </p>
        <p className="reveal mt-8 text-lg text-ink/90" style={{ ["--d" as string]: "0.25s" }}>We cannot wait to celebrate with you.</p>

        <div className="draw mx-auto mt-6 flex flex-col items-center">
          <svg viewBox="0 0 200 90" className="h-20 w-44" aria-hidden="true">
            <path className="thread" pathLength={1} d="M0 10C60 10 80 80 100 86C120 80 140 10 200 10" />
          </svg>
          <Image src="/brand/logo.png" alt="Pramit and Rupali monogram — #WrittenInFate" width={180} height={180} className="fade-in-late -mt-2 h-40 w-40" />
        </div>

        <p className="reveal font-display mt-6 text-xl text-muted">With love,</p>
        <p className="reveal font-display text-4xl italic text-forest">{site.couple.displayName}</p>
        <p className="reveal mt-3 text-sm font-semibold uppercase tracking-[0.26em] text-muted">
          {site.dates.short} · {site.hashtag}
        </p>
        <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-3">
          <ShareButton className="btn btn-primary" />
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            {site.instagram.handle}
          </a>
        </div>
      </div>
    </section>
  );
}
