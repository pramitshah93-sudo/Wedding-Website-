"use client";
import { useEffect, useState } from "react";
import { events, rowsForDay, effective, dayThemes, type WeddingEvent } from "@/content/events";
import { venues, directionsFor, baraatDeparture } from "@/content/venues";
import { site } from "@/content/site";
import { googleCalendarUrl } from "@/lib/calendar";
import { istDate } from "@/lib/time";
import { accents } from "./accents";
import { ShareButton } from "../Share";

type View = "editorial" | "glance";

function DirectionsLink({ e, light = false }: { e: WeddingEvent; light?: boolean }) {
  const v = venues[e.venueId];
  const d = directionsFor(v);
  return (
    <a
      href={d.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold ${light ? "text-ivory" : "text-forest"} link-quiet`}
      aria-label={`${d.verified ? "Directions to" : "Search Google Maps for"} ${v.name}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 21s-6-5.6-6-10.5A6 6 0 0 1 18 10.5C18 15.4 12 21 12 21z" />
        <circle cx="12" cy="10.5" r="2" />
      </svg>
      {d.verified ? "Directions" : "Find on Maps"}
    </a>
  );
}

function CalendarLinks({ e, light = false }: { e: WeddingEvent; light?: boolean }) {
  const cls = `inline-flex min-h-11 items-center text-sm font-semibold link-quiet ${light ? "text-ivory" : "text-forest"}`;
  return (
    <>
      <a href={`/calendar/${e.id}.ics`} className={cls} download>
        Add to calendar
      </a>
      <a href={googleCalendarUrl(e)} target="_blank" rel="noopener noreferrer" className={cls}>
        Google Calendar
      </a>
    </>
  );
}

function VenueChip({ e, light = false }: { e: WeddingEvent; light?: boolean }) {
  const v = venues[e.venueId];
  return (
    <div className={`text-[0.95rem] ${light ? "text-ivory/90" : "text-ink"}`}>
      <p>
        <span className={`mr-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] ${light ? "text-[#e2c896]" : "text-muted"}`}>Venue</span>
        <strong className="font-semibold">{v.name}</strong>
        <span className={light ? "text-ivory/70" : "text-muted"}> · Vadodara</span>
      </p>
      {e.departsFromBaraatPoint && (
        <p className="mt-1">
          <span className={`mr-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] ${light ? "text-[#e2c896]" : "text-muted"}`}>Departs from</span>
          {baraatDeparture.confirmed && baraatDeparture.name ? (
            <strong className="font-semibold">{baraatDeparture.name}</strong>
          ) : (
            <span className={light ? "text-ivory/80" : "text-muted"}>{baraatDeparture.pendingMessage}</span>
          )}
        </p>
      )}
    </div>
  );
}

function EventPanel({ e }: { e: WeddingEvent }) {
  const a = accents[e.accent];
  const time = effective(e).time;
  if (e.ceremonial) {
    return (
      <article className="forest relative overflow-hidden rounded-t-[999px] px-6 pb-12 pt-24 text-center md:px-16 md:pt-28" aria-labelledby={`ev-${e.id}`}>
        <div className="pointer-events-none absolute inset-3 rounded-t-[999px] border border-[#e2c896]/35" aria-hidden="true" />
        <p className="eyebrow eyebrow-light">The sacred union</p>
        <p className="font-display mt-5 text-7xl font-light tabular-nums lining-nums text-[#f0dcb4] md:text-8xl">
          <time dateTime={effective(e).start}>{time}</time>
        </p>
        <h3 id={`ev-${e.id}`} className="font-display mt-4 text-5xl md:text-6xl">{e.title}</h3>
        <p className="font-display mt-3 text-2xl italic text-ivory/90">{e.subtitle}</p>
        <p className="mx-auto mt-5 max-w-xl text-ivory/85">{e.description}</p>
        {e.update?.note && <p className="mt-3 text-sm text-[#f0dcb4]">{e.update.note}</p>}
        <div className="mt-6 flex justify-center"><VenueChip e={e} light /></div>
        <div className="mt-4 flex flex-wrap justify-center gap-x-6">
          <DirectionsLink e={e} light />
          <CalendarLinks e={e} light />
        </div>
      </article>
    );
  }
  return (
    <article className={`relative h-full rounded-[1.25rem] px-6 py-8 md:px-9 md:py-10 ${a.panel}`} aria-labelledby={`ev-${e.id}`}>
      <div className="flex items-center gap-3">
        <span className={`h-2 w-2 rounded-full ${a.dot}`} aria-hidden="true" />
        <p className={`text-[1.05rem] font-semibold tracking-[0.06em] ${a.ink}`}>
          <time dateTime={effective(e).start}>{time}</time>
          {e.update && <span className="ml-3 rounded-full bg-white/50 px-2.5 py-0.5 text-xs font-semibold tracking-wide">Updated timing</span>}
        </p>
      </div>
      <h3 id={`ev-${e.id}`} className="font-display mt-3 text-[2.1rem] leading-[1.05] md:text-[2.6rem]">{e.title}</h3>
      <p className={`font-display mt-2 text-xl italic ${a.dark ? "text-ivory/85" : "text-muted"}`}>{e.subtitle}</p>
      <p className={`mt-4 max-w-2xl ${a.dark ? "text-ivory/85" : "text-ink/85"}`}>{e.description}</p>
      {e.update?.note && <p className="mt-2 text-sm font-medium">{e.update.note}</p>}
      {e.dressCode && (
        <p className="mt-3 text-sm">
          <span className="font-semibold">Attire: </span>
          {e.dressCode}
        </p>
      )}
      <div className={`mt-6 border-t pt-4 ${a.dark ? "border-ivory/20" : "border-forest/12"}`}>
        <VenueChip e={e} light={a.dark} />
        <div className="mt-1 flex flex-wrap gap-x-6">
          <DirectionsLink e={e} light={a.dark} />
          <CalendarLinks e={e} light={a.dark} />
        </div>
      </div>
    </article>
  );
}

function Editorial({ day }: { day: 1 | 2 }) {
  const rows = rowsForDay(day);
  let lastVenue: string | null = null;
  return (
    <div className="space-y-6 md:space-y-8">
      {rows.map((row) => {
        const venueChanged = lastVenue !== null && lastVenue !== row[0].venueId;
        lastVenue = row[0].venueId;
        return (
          <div key={row[0].id}>
            {venueChanged && (
              <div className="my-10 flex items-center gap-4 md:my-14" role="note">
                <span className="h-px flex-1 bg-gold/60" aria-hidden="true" />
                <p className="text-center">
                  <span className="eyebrow block">Venue change</span>
                  <span className="font-display mt-1 block text-2xl text-forest md:text-3xl">
                    Evening celebrations at {venues[row[0].venueId].name}
                  </span>
                </p>
                <span className="h-px flex-1 bg-gold/60" aria-hidden="true" />
              </div>
            )}
            {row.length > 1 ? (
              <div>
                <p className="mb-3 text-center text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-olive-ink">
                  Taking place at the same time · {effective(row[0]).time}
                </p>
                <div className="grid gap-4 md:grid-cols-2 md:gap-6">
                  {row.map((e) => (
                    <EventPanel key={e.id} e={e} />
                  ))}
                </div>
              </div>
            ) : (
              <EventPanel e={row[0]} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function GlanceTable({ day, showDay = false }: { day: 1 | 2; showDay?: boolean }) {
  const list = events.filter((e) => e.day === day);
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">
        {day === 1 ? site.dates.day1.label : site.dates.day2.label} — functions, times and venues
      </caption>
      <thead className="hidden md:table-header-group">
        <tr className="border-b border-forest/20 text-[0.7rem] uppercase tracking-[0.22em] text-muted">
          {showDay && <th className="py-3 pr-4 font-semibold">Date</th>}
          <th className="py-3 pr-4 font-semibold">Time</th>
          <th className="py-3 pr-4 font-semibold">Function</th>
          <th className="py-3 pr-4 font-semibold">Venue</th>
          <th className="py-3 font-semibold no-print"><span className="sr-only">Directions</span></th>
        </tr>
      </thead>
      <tbody>
        {list.map((e) => (
          <tr key={e.id} className={`grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-forest/12 py-4 md:table-row ${e.ceremonial ? "bg-blush/40" : ""}`}>
            {showDay && <td className="hidden py-4 pr-4 md:table-cell">{day === 1 ? "26 Feb" : "27 Feb"}</td>}
            <td className="row-span-3 pr-2 align-top text-[1.05rem] font-semibold text-forest md:py-4 md:pl-2 md:pr-4">
              <time dateTime={effective(e).start}>{effective(e).time}</time>
              {e.parallelGroup && <span className="mt-1 block text-xs font-medium text-olive-ink">same time</span>}
            </td>
            <td className="align-top md:py-4 md:pr-4">
              <span className="font-display text-[1.45rem] leading-tight text-forest">{e.title}</span>
              {e.ceremonial && <span className="ml-2 align-middle text-xs font-semibold uppercase tracking-[0.18em] text-rose-ink">Sacred union</span>}
            </td>
            <td className="align-top text-[0.98rem] text-ink md:py-4 md:pr-4">
              {venues[e.venueId].name}
              {e.departsFromBaraatPoint && (
                <span className="block text-sm text-muted">
                  {baraatDeparture.confirmed && baraatDeparture.name ? `Departs from ${baraatDeparture.name}` : "Departure point to be shared"}
                </span>
              )}
            </td>
            <td className="no-print align-top md:py-4">
              <DirectionsLink e={e} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Prints both days on one clean page, whatever is selected on screen. */
function PrintProgramme() {
  return (
    <div className="print-only">
      <p className="font-display text-center text-3xl">Pramit &amp; Rupali — Wedding Programme</p>
      <p className="mb-6 text-center text-sm">{site.dates.short} · {site.region} · All times IST</p>
      {[1, 2].map((d) => (
        <div key={d} className="mb-6">
          <p className="font-display mb-2 text-xl">{d === 1 ? site.dates.day1.label : site.dates.day2.label}</p>
          <GlanceTable day={d as 1 | 2} />
        </div>
      ))}
    </div>
  );
}

export function Schedule({ defaultView = "editorial" as View, headingLevel = 2 }: { defaultView?: View; headingLevel?: 2 | 1 }) {
  const [day, setDay] = useState<1 | 2>(1);
  const [view, setView] = useState<View>(defaultView);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const q = p.get("day");
    const v = p.get("view");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading URL after hydration
    if (q === "1" || q === "2") setDay(Number(q) as 1 | 2);
    else if (istDate(Date.now()) === site.dates.day2.iso) setDay(2);
    if (v === "glance" || v === "editorial") setView(v);
  }, []);

  const H = headingLevel === 1 ? "h1" : "h2";
  const dayInfo = day === 1 ? site.dates.day1 : site.dates.day2;
  const dayVenues = [...new Set(events.filter((e) => e.day === day).map((e) => venues[e.venueId].name))];

  return (
    <div>
      <div className="no-print text-center">
        <p className="eyebrow">The Wedding Programme</p>
        <H id="celebrations-title" className="font-display mt-5 text-[2.6rem] leading-tight text-forest md:text-6xl">
          Our Celebrations
        </H>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted">All times are India Standard Time. Two venues in Vadodara.</p>
      </div>

      {/* Day selector */}
      <div role="tablist" aria-label="Choose a day" className="no-print mx-auto mt-10 grid max-w-xl grid-cols-2 gap-3">
        {([1, 2] as const).map((d) => {
          const info = d === 1 ? site.dates.day1 : site.dates.day2;
          const active = d === day;
          return (
            <button
              key={d}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls="schedule-panel"
              id={`tab-day-${d}`}
              onClick={() => setDay(d)}
              className={`group rounded-[1.1rem] border px-4 py-4 text-center transition-all duration-500 ${
                active ? "border-forest bg-forest text-ivory shadow-[0_14px_30px_-18px_rgba(41,44,37,0.6)]" : "border-forest/20 bg-porcelain text-forest hover:border-forest/50"
              }`}
            >
              <span className="font-display block text-3xl leading-none md:text-4xl">{info.short.toUpperCase()}</span>
              <span className={`mt-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.28em] ${active ? "text-[#e2c896]" : "text-muted"}`}>
                {info.weekday}
              </span>
            </button>
          );
        })}
      </div>

      <div className="no-print mx-auto mt-6 flex max-w-xl items-center justify-center">
        <div className="inline-flex rounded-full border border-forest/20 bg-porcelain p-1" role="group" aria-label="Schedule view">
          {(["editorial", "glance"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`min-h-10 rounded-full px-5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                view === v ? "bg-blush text-forest" : "text-muted hover:text-forest"
              }`}
            >
              {v === "editorial" ? "Experience" : "At a glance"}
            </button>
          ))}
        </div>
      </div>

      <div id="schedule-panel" role="tabpanel" aria-labelledby={`tab-day-${day}`} className="no-print mx-auto mt-12 max-w-5xl">
        <div key={`${day}-${view}`} className="animate-[fadeUp_0.6s_var(--ease-silk)]">
          <div className="mb-8 text-center">
            <p className="font-display text-3xl italic text-rose-ink md:text-4xl">{dayThemes[day].title}</p>
            <p className="mt-2 text-base text-ink">
              {dayInfo.label} · <strong className="font-semibold text-forest">{dayVenues.join(" (morning) → ")}{dayVenues.length > 1 ? " (evening)" : ""}</strong>
            </p>
          </div>
          {view === "editorial" ? <Editorial day={day} /> : <GlanceTable day={day} />}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <a href={`/calendar/day-${day}.ics`} download className="btn btn-ghost">
            Save {dayInfo.short} to calendar
          </a>
          <a href="/calendar/full-programme.ics" download className="btn btn-ghost">
            Full programme (.ics)
          </a>
          <ShareButton
            label={`Share ${dayInfo.short}`}
            path={`/schedule?day=${day}`}
            message={`Wedding programme for ${dayInfo.label} — Pramit & Rupali:\n{url}`}
          />
          <button type="button" onClick={() => window.print()} className="btn btn-ghost">
            Print programme
          </button>
        </div>
      </div>
      <PrintProgramme />
    </div>
  );
}
