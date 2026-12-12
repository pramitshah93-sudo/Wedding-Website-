"use client";
import { phaseAt } from "@/lib/time";
import { useNow } from "@/lib/useNow";

/** Hides RSVP / accommodation prompts once the website becomes a memory book. */
export function HideAfterWedding({ children }: { children: React.ReactNode }) {
  const now = useNow(60_000);
  if (now !== null && phaseAt(now).kind === "post") return null;
  return <>{children}</>;
}
