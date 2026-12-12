"use client";
import { useEffect, useState } from "react";
import { features } from "@/content/site";

/**
 * Current time in ms, ticking every `interval`. Returns null until mounted (avoids hydration mismatch).
 * `?at=2027-02-27T18:00:00+05:30` previews another moment (client-side only).
 */
export function useNow(interval = 1000) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    let offset = 0;
    if (features.allowTimePreview) {
      const at = new URLSearchParams(window.location.search).get("at");
      const t = at ? Date.parse(at.replace(" ", "+")) : NaN;
      if (!Number.isNaN(t)) offset = t - Date.now();
    }
    const tick = () => setNow(Date.now() + offset);
    tick();
    const id = setInterval(tick, interval);
    return () => clearInterval(id);
  }, [interval]);
  return now;
}
