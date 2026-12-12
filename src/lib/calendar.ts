import { events, effective, type WeddingEvent } from "@/content/events";
import { venues, baraatDeparture } from "@/content/venues";
import { site } from "@/content/site";

/** 2027-02-26T10:30:00+05:30 → 20270226T050000Z */
function utcStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function esc(s: string) {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

/** Fold lines at 75 octets as RFC 5545 requires. */
function fold(line: string) {
  const out: string[] = [];
  let cur = "";
  for (const ch of line) {
    if (new TextEncoder().encode(cur + ch).length > 74) {
      out.push(cur);
      cur = " " + ch;
    } else cur += ch;
  }
  out.push(cur);
  return out.join("\r\n");
}

function location(e: WeddingEvent) {
  const v = venues[e.venueId];
  return [v.name, v.address ?? v.city].join(", ");
}

function description(e: WeddingEvent) {
  const parts = [e.subtitle, "", `Venue: ${venues[e.venueId].name}, ${venues[e.venueId].city}`];
  if (e.departsFromBaraatPoint) {
    parts.push(
      baraatDeparture.confirmed && baraatDeparture.name
        ? `Baraat departs from: ${baraatDeparture.name}`
        : `Baraat departure point: ${baraatDeparture.pendingMessage}`,
    );
  }
  parts.push("Times shown are start times from the official programme.", "", `${site.url}/schedule`, site.hashtag);
  return parts.join("\n");
}

function vevent(e: WeddingEvent, stamp: string) {
  const { start } = effective(e);
  const lines = [
    "BEGIN:VEVENT",
    `UID:${e.id}@pramit-rupali-wedding`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${utcStamp(start)}`,
    // No DTEND: end times have not been announced, so none is invented.
    `SUMMARY:${esc(`${e.title} — ${site.couple.displayName}`)}`,
    `LOCATION:${esc(location(e))}`,
    `DESCRIPTION:${esc(description(e))}`,
    "END:VEVENT",
  ];
  return lines.map(fold).join("\r\n");
}

function allDay(date: string, title: string, stamp: string, uid: string) {
  const d = date.replace(/-/g, "");
  const next = new Date(Date.parse(date + "T00:00:00Z") + 86400_000).toISOString().slice(0, 10).replace(/-/g, "");
  return [
    "BEGIN:VEVENT",
    `UID:${uid}@pramit-rupali-wedding`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${d}`,
    `DTEND;VALUE=DATE:${next}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(site.region)}`,
    `DESCRIPTION:${esc(`${site.lines.brand}\n${site.url}\n${site.hashtag}`)}`,
    "TRANSP:TRANSPARENT",
    "END:VEVENT",
  ]
    .map(fold)
    .join("\r\n");
}

function wrap(body: string[], name: string) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pramit & Rupali//Written in Fate//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    fold(`X-WR-CALNAME:${esc(name)}`),
    ...body,
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function icsFiles(stamp = utcStamp(new Date().toISOString())) {
  const files: Record<string, string> = {};
  for (const e of events) files[`${e.id}.ics`] = wrap([vevent(e, stamp)], `${e.title} — Pramit & Rupali`);
  files["day-1.ics"] = wrap(events.filter((e) => e.day === 1).map((e) => vevent(e, stamp)), "Pramit & Rupali — 26 Feb");
  files["day-2.ics"] = wrap(events.filter((e) => e.day === 2).map((e) => vevent(e, stamp)), "Pramit & Rupali — 27 Feb");
  files["full-programme.ics"] = wrap(events.map((e) => vevent(e, stamp)), "Pramit & Rupali — Wedding Programme");
  files["save-the-dates.ics"] = wrap(
    [
      allDay(site.dates.day1.iso, "Wedding of Pramit & Rupali — Day One", stamp, "save-day-1"),
      allDay(site.dates.day2.iso, "Wedding of Pramit & Rupali — Day Two", stamp, "save-day-2"),
    ],
    "Pramit & Rupali — Save the Dates",
  );
  return files;
}

/** Google Calendar link. Start = end because no end time has been announced. */
export function googleCalendarUrl(e: WeddingEvent) {
  const s = utcStamp(effective(e).start);
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.title} — ${site.couple.displayName}`,
    dates: `${s}/${s}`,
    ctz: "Asia/Kolkata",
    location: location(e),
    details: `${e.subtitle}\n${site.url}/schedule`,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}
