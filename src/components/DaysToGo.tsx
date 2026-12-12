"use client";
import { milestones } from "@/content/events";
import { remaining } from "@/lib/time";
import { useNow } from "@/lib/useNow";

export function DaysToGo() {
  const now = useNow(60_000);
  if (now === null) return <span>Forever begins soon</span>;
  const r = remaining(milestones.celebrationsBegin, now);
  if (r.done) return <span>Forever has begun</span>;
  return <span>{r.days > 0 ? `${r.days} days to go` : "Today"}</span>;
}
