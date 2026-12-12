import Image from "next/image";
import Link from "next/link";
import { chapters, storyIntro, type Chapter } from "@/content/story";
import { site } from "@/content/site";
import { Photo } from "../Photo";
import { StoryThread } from "../StoryThread";
import { GoldRule, Lotus } from "../Ornaments";
import { DaysToGo } from "../DaysToGo";

function Head({ c, center = false, light = false }: { c: Chapter; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      <div className={`reveal flex items-center gap-4 ${center ? "justify-center" : ""}`}>
        <span className={`font-display text-5xl font-light leading-none md:text-6xl ${light ? "text-[#e2c896]" : "text-gold"}`}>{c.number}</span>
        <span className={`h-px w-10 ${light ? "bg-[#e2c896]/60" : "bg-gold/60"}`} aria-hidden="true" />
        <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{c.kicker}</span>
      </div>
      <p className={`reveal mt-4 text-sm font-medium tracking-[0.14em] uppercase ${light ? "text-ivory/70" : "text-muted"}`}>{c.period}</p>
      <h3 className={`reveal font-display mt-3 text-[2.2rem] leading-[1.08] md:text-5xl ${light ? "text-ivory" : "text-forest"}`}>{c.headline}</h3>
    </div>
  );
}

function Body({ c, className = "" }: { c: Chapter; className?: string }) {
  return (
    <div className={`reveal prose-editorial mt-6 text-[1.05rem] leading-[1.8] text-ink/90 md:text-lg ${className}`}>
      {c.body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function Opening({ c }: { c: Chapter }) {
  return (
    <div className="mx-auto max-w-3xl pl-8 md:pl-16 lg:pl-0">
      <div className="lg:bg-ivory lg:py-6">
        <Head c={c} center />
      </div>
      <div className="draw relative mx-auto mt-10 max-w-md bg-ivory py-2" aria-hidden="true">
        <svg viewBox="0 0 400 70" className="w-full">
          <path className="thread" pathLength={1} d="M40 35C120 5 160 65 200 35S300 5 360 35" />
          <circle cx="40" cy="35" r="3" fill="#AC8952" className="fade-in-late" />
          <circle cx="360" cy="35" r="3" fill="#AC8952" className="fade-in-late" />
        </svg>
        <div className="-mt-2 flex justify-between text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-olive-ink">
          <span>Ahmedabad</span>
          <span>Mumbai</span>
        </div>
      </div>
      <div className="mt-10 lg:bg-ivory lg:py-4">
        <Body c={c} className="mx-auto max-w-2xl text-center [&>p:first-child]:font-serif [&>p:first-child]:text-2xl [&>p:first-child]:italic [&>p:last-child]:font-serif [&>p:last-child]:text-2xl [&>p:last-child]:text-rose-ink" />
      </div>
    </div>
  );
}

function Portrait({ c, side }: { c: Chapter; side: "left" | "right" }) {
  const photo = c.photos[0];
  return (
    <div className={`grid items-center gap-12 pl-8 md:pl-16 lg:grid-cols-2 lg:gap-24 lg:pl-0`}>
      <div className={`${side === "left" ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"}`}>
        {photo && (
          <figure className="reveal relative mx-auto max-w-sm">
            <div className="frame-gold rounded-[2px]">
              <div className="reveal-photo relative aspect-[4/5] overflow-hidden rounded-[2px] shadow-[0_24px_50px_-28px_rgba(41,44,37,0.5)]">
                <Photo id={photo} sizes="(min-width:1024px) 24rem, 80vw" className="absolute inset-0" />
              </div>
            </div>
            {c.quote && <figcaption className="font-display mt-8 text-center text-xl italic text-rose-ink">{c.quote}</figcaption>}
          </figure>
        )}
      </div>
      <div className={`${side === "left" ? "lg:order-2 lg:pl-6" : "lg:order-1 lg:pr-6"} lg:bg-ivory lg:py-6`}>
        <Head c={c} />
        <Body c={c} />
      </div>
    </div>
  );
}

function Promise({ c }: { c: Chapter }) {
  return (
    <div className="pl-8 md:pl-16 lg:pl-0">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-t-[999px] border border-gold/45 bg-[#f6e9e5] px-6 pb-14 pt-24 md:px-20 md:pt-32">
        <div className="pointer-events-none absolute inset-3 rounded-t-[999px] border border-gold/25" aria-hidden="true" />
        <Lotus className="reveal mx-auto mb-8 w-20" />
        <Head c={c} center />
        <Body c={c} className="mx-auto max-w-xl text-center" />
        <div className="reveal font-display mt-10 flex flex-col items-center gap-1 text-3xl italic text-forest md:flex-row md:justify-center md:gap-6 md:text-4xl">
          {c.signoff?.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Quote({ c }: { c: Chapter }) {
  const photo = c.photos[0];
  return (
    <div className="grid items-center gap-12 pl-8 md:pl-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:pl-0">
      <div className="lg:bg-ivory lg:py-6 lg:pr-8">
        <Head c={c} />
        <Body c={c} />
      </div>
      <div className="relative lg:pl-12">
        <blockquote className="reveal font-display text-[2.4rem] italic leading-[1.1] text-rose-ink md:text-6xl">
          <span className="text-gold">“</span>
          {c.quote}
          <span className="text-gold">”</span>
        </blockquote>
        {photo && (
          <div className="reveal mt-10 w-48 md:w-60">
            <div className="reveal-photo arch relative aspect-[3/4] shadow-[0_24px_50px_-28px_rgba(41,44,37,0.5)]">
              <Photo id={photo} sizes="15rem" className="absolute inset-0" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Cities({ c }: { c: Chapter }) {
  const photo = c.photos[0];
  return (
    <div className="grid items-center gap-12 pl-8 md:pl-16 lg:grid-cols-2 lg:gap-24 lg:pl-0">
      <div className="lg:order-1 lg:bg-ivory lg:py-6 lg:pr-6">
        <Head c={c} />
        <div className="draw mt-8 max-w-sm" aria-hidden="true">
          <div className="flex justify-between text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-olive-ink">
            <span>Ahmedabad</span>
            <span>Mumbai</span>
          </div>
          <svg viewBox="0 0 400 50" className="mt-1 w-full">
            <path className="thread" pathLength={1} d="M10 25C90 -5 140 55 200 25S320 -5 390 25" />
            <path d="M190 25l10-6 10 6-10 6z" fill="none" stroke="#B85D70" strokeWidth="1" className="fade-in-late" />
          </svg>
        </div>
        <Body c={c} />
      </div>
      <div className="lg:order-2 lg:pl-8">
        {photo && (
          <div className="reveal relative mx-auto max-w-sm">
            <div className="reveal-photo relative aspect-[4/5] overflow-hidden rounded-[2px] shadow-[0_24px_50px_-28px_rgba(41,44,37,0.5)]">
              <Photo id={photo} sizes="(min-width:1024px) 24rem, 80vw" className="absolute inset-0" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-24 w-24 border-b border-l border-gold/60 md:block" aria-hidden="true" />
            <div className="absolute -right-6 -top-6 hidden h-24 w-24 border-r border-t border-gold/60 md:block" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
}

function Archive({ c }: { c: Chapter }) {
  return (
    <div className="pl-8 md:pl-16 lg:pl-0">
      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="lg:bg-ivory lg:py-6 lg:pr-6">
          <Head c={c} />
          <Body c={c} />
        </div>
        <div className="reveal relative mx-auto w-full max-w-sm lg:ml-8">
          {/* a page from a personal archive */}
          <div className="linen relative rotate-[-1.2deg] rounded-[3px] px-8 py-12 shadow-[0_24px_60px_-30px_rgba(41,44,37,0.45)] ring-1 ring-gold/25">
            <div className="absolute inset-y-0 left-2 flex flex-col justify-around" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="block h-2.5 w-1.5 rounded-sm bg-sage/70" />
              ))}
            </div>
            <div className="font-display space-y-1 pl-3 text-[1.15rem] italic sm:text-[1.35rem] leading-snug text-forest">
              {site.archivePoem.map((l) => (
                <p key={l}>{l.replace(" ♡", "\u00a0♡")}</p>
              ))}
            </div>
            <p className="mt-6 pl-3 text-sm font-medium tracking-[0.18em] text-rose-ink">{site.archiveSignature}</p>
          </div>
          <div className="mt-10 text-center">
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Discover The PR Archive
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Signature moment 3 — the thread arrives at the monogram and the wedding date. */
function Finale({ c }: { c: Chapter }) {
  return (
    <div className="relative mx-auto max-w-3xl pl-8 text-center md:pl-16 lg:pl-0">
      <div className="lg:bg-ivory lg:py-6">
        <Head c={c} center />
        <Body c={c} className="mx-auto max-w-2xl text-center [&>p:last-child]:font-serif [&>p:last-child]:text-2xl [&>p:last-child]:italic [&>p:last-child]:text-rose-ink" />
        <div className="reveal font-display mt-8 text-2xl text-forest">
          {c.signoff?.map((s, i) => (
            <p key={s} className={i === 1 ? "mt-1 text-3xl italic" : "text-xl text-muted"}>
              {s}
            </p>
          ))}
        </div>
      </div>
      <div className="draw relative mx-auto mt-6 flex flex-col items-center">
        <svg viewBox="0 0 40 120" className="h-28 w-10" aria-hidden="true">
          <path className="thread" pathLength={1} d="M20 0C8 30 32 60 20 120" />
        </svg>
        <div className="fade-in-late relative bg-ivory py-2">
          <Image src="/brand/logo.png" alt="Pramit and Rupali monogram" width={200} height={200} className="h-44 w-44 md:h-52 md:w-52" />
        </div>
        <p className="fade-in-late font-display mt-4 text-4xl text-forest md:text-5xl">{site.dates.short}</p>
        <p className="fade-in-late mt-2 text-sm font-medium uppercase tracking-[0.24em] text-muted">
          {site.region} · <DaysToGo />
        </p>
        <Link href="#celebrations" className="fade-in-late btn btn-primary mt-9">
          See the Celebrations
        </Link>
      </div>
    </div>
  );
}

const layouts: Record<Chapter["layout"], (p: { c: Chapter }) => React.ReactNode> = {
  opening: Opening,
  "portrait-left": (p) => <Portrait {...p} side="left" />,
  "portrait-right": (p) => <Portrait {...p} side="right" />,
  promise: Promise,
  quote: Quote,
  cities: Cities,
  archive: Archive,
  finale: Finale,
};

export function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="relative px-5 pb-28 pt-24 md:px-8 md:pt-32">
      <header className="relative z-10 mx-auto max-w-3xl bg-ivory pb-6 text-center">
        <p className="reveal eyebrow">Our Story · Nine Chapters</p>
        <h2 id="story-title" className="reveal font-display mt-5 text-[3.2rem] italic leading-none text-forest md:text-8xl">
          {storyIntro.title}
        </h2>
        <p className="reveal font-display mt-6 text-2xl text-muted md:text-[1.75rem]">{storyIntro.subtitle}</p>
        <GoldRule className="reveal mt-8" />
      </header>

      <div className="relative mx-auto mt-16 max-w-6xl">
        <StoryThread />
        <ol className="relative space-y-28 md:space-y-40">
          {chapters.map((c) => {
            const L = layouts[c.layout];
            return (
              <li key={c.id} id={`chapter-${c.id}`} className="relative scroll-mt-24">
                <span aria-hidden="true" className="absolute left-[15px] top-3 z-10 h-[11px] w-[11px] rotate-45 border border-gold bg-ivory md:left-[35px] lg:left-[calc(50%-5px)] lg:-top-14" />
                <L c={c} />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
