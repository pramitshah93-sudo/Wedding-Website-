"use client";
import Link from "next/link";
import { effective, dayThemes, events } from "@/content/events";
import { venues, directionsFor, baraatDeparture } from "@/content/venues";
import { memoryBook } from "@/content/announcements";
import { site } from "@/content/site";
import { phaseAt, untilLabel } from "@/lib/time";
import { useNow } from "@/lib/useNow";
import { ShareButton } from "../Share";
import { GoldRule } from "../Ornaments";

/** Wedding-day "Up next" and the post-wedding memory book. Renders nothing before the wedding. */
export function LiveNow() {
  const now = useNow(30_000);
  if (now === null) return null;
  const phase = phaseAt(now);

  if (phase.kind === "post") {
    return (
      <section aria-labelledby="forever-title" className="forest px-6 pb-24 pt-32 text-center md:pb-32 md:pt-40">
        <p className="eyebrow eyebrow-light">{site.dates.short}</p>
        <h2 id="forever-title" className="font-display mt-5 text-5xl italic md:text-7xl">{memoryBook.title}</h2>
        <GoldRule light className="mt-8" />
        <div className="font-display mt-8 space-y-1 text-2xl text-ivory/90 md:text-3xl">
          {memoryBook.lines.map((l) => <p key={l}>{l}</p>)}
        </div>
        <p className="mt-8 text-lg text-ivory/85">{memoryBook.thanks}</p>
        <p className="font-display mt-6 text-3xl italic">{site.couple.displayName}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="#story" className="btn btn-light">Relive Our Story</Link>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">The PR Archive</a>
        </div>
      </section>
    );
  }

  if (phase.kind !== "live") return null;
  const day = phase.day;
  const todays = events.filter((e) => e.day === day);
  const venueNames = [...new Set(todays.map((e) => venues[e.venueId].name))];

  return (
    <section aria-labelledby="live-title" className="forest px-5 pb-14 pt-24 md:pb-20 md:pt-32">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="eyebrow eyebrow-light">
            Today · {day === 1 ? site.dates.day1.label : site.dates.day2.label}
          </p>
          <p className="text-sm text-ivory/75">{venueNames.join(" → ")}</p>
        </div>
        <h2 id="live-title" className="sr-only">Happening today</h2>

        {phase.next ? (
          <div className="mt-8 rounded-[2rem] border border-[#e2c896]/40 p-7 md:p-10">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.32em] text-[#e2c896]">Up next</p>
            {phase.next.map((e) => {
              const v = venues[e.venueId];
              const dir = directionsFor(v);
              return (
                <div key={e.id} className="mt-4 first:mt-4">
                  <p className="font-display text-4xl md:text-6xl">{e.title}</p>
                  <p className="mt-3 text-xl text-ivory/90">
                    <strong className="font-semibold">{effective(e).time}</strong> · {v.name}
                    {e.update && <span className="ml-2 rounded-full bg-[#e2c896]/20 px-3 py-0.5 text-sm text-[#f0dcb4]">Updated timing</span>}
                  </p>
                  {e.departsFromBaraatPoint && (
                    <p className="mt-2 text-ivory/80">
                      {baraatDeparture.confirmed && baraatDeparture.name ? `Departs from ${baraatDeparture.name}` : baraatDeparture.pendingMessage}
                    </p>
                  )}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a href={dir.href} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                      {dir.verified ? "Directions" : "Find on Google Maps"}
                    </a>
                    <span className="text-ivory/80">Scheduled to begin {untilLabel(effective(e).start, now)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="font-display mt-8 text-3xl italic">
            {day === 1 ? "That's a wrap for today — see you tomorrow morning at Waves Club." : "Thank you for celebrating with us tonight."}
          </p>
        )}

        <div className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ivory/70">{dayThemes[day].title} — today&apos;s programme</p>
          <ul className="mt-4 divide-y divide-ivory/15 border-y border-ivory/15">
            {todays.map((e) => {
              const past = Date.parse(effective(e).start) <= now;
              return (
                <li key={e.id} className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3 ${past ? "opacity-55" : ""}`}>
                  <span className="font-display text-xl">{e.title}</span>
                  <span className="text-ivory/85">
                    {effective(e).time} · {venues[e.venueId].name}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/schedule?day=${day}`} className="btn btn-outline-light">Full schedule</Link>
            <ShareButton label="Share today's programme" path={`/schedule?day=${day}`} message={`Today's wedding programme for Pramit & Rupali:\n{url}`} className="btn btn-outline-light" />
          </div>
        </div>
      </div>
    </section>
  );
}
