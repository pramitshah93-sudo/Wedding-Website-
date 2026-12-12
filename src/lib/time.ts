import { events, effective, milestones, type WeddingEvent } from "@/content/events";
import { features } from "@/content/site";

export type Phase =
  | { kind: "before" }
  | { kind: "live"; day: 1 | 2; next: WeddingEvent[] | null; upcomingToday: WeddingEvent[] }
  | { kind: "post" };

/** Calendar date (YYYY-MM-DD) in India for a given instant. Independent of the visitor's time zone. */
export function istDate(ms: number) {
  return new Date(ms + 5.5 * 3600_000).toISOString().slice(0, 10);
}

export function phaseAt(ms: number): Phase {
  const mode = features.mode;
  const post = Date.parse(features.postWeddingFrom);
  const begin = Date.parse(milestones.celebrationsBegin);
  const d = istDate(ms);

  if (mode === "post" || (mode === "auto" && ms >= post)) return { kind: "post" };
  if (mode === "before") return { kind: "before" };

  let day: 1 | 2 | null = d === "2027-02-26" ? 1 : d === "2027-02-27" ? 2 : null;
  // Hastmelap runs late; treat the small hours of 28 Feb as still Day Two.
  if (d === "2027-02-28" && ms < post) day = 2;
  if (mode === "live" && !day) day = ms < begin ? 1 : 2;

  if (!day) return { kind: "before" };

  const todays = events.filter((e) => e.day === day);
  const upcoming = todays.filter((e) => Date.parse(effective(e).start) > ms);
  let next: WeddingEvent[] | null = null;
  if (upcoming.length) {
    const t = effective(upcoming[0]).start;
    next = upcoming.filter((e) => effective(e).start === t);
  }
  return { kind: "live", day, next, upcomingToday: upcoming };
}

export function remaining(targetIso: string, now: number) {
  const diff = Math.max(0, Date.parse(targetIso) - now);
  const s = Math.floor(diff / 1000);
  return {
    done: diff === 0,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/** "in 2 hrs 15 min" style label, never negative. */
export function untilLabel(targetIso: string, now: number) {
  const r = remaining(targetIso, now);
  if (r.done) return "now";
  if (r.days > 0) return `in ${r.days} day${r.days === 1 ? "" : "s"}`;
  if (r.hours > 0) return `in ${r.hours} hr${r.hours === 1 ? "" : "s"} ${r.minutes} min`;
  return `in ${Math.max(1, r.minutes)} min`;
}
