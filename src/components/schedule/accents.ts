import type { Accent } from "@/content/events";

/** Mood colours for each celebration — design only, never a dress code. */
export const accents: Record<Accent, { panel: string; ink: string; dot: string; dark?: boolean }> = {
  marigold: { panel: "bg-[#f8ead0]", ink: "text-[#86561a]", dot: "bg-[#e0a526]" },
  rose: { panel: "bg-blush", ink: "text-rose-ink", dot: "bg-rose" },
  midnight: { panel: "bg-[#25302b] text-ivory", ink: "text-[#e2c896]", dot: "bg-[#e2c896]", dark: true },
  sage: { panel: "bg-[#e7eadf]", ink: "text-olive-ink", dot: "bg-olive" },
  festive: { panel: "bg-[#f4e3d7]", ink: "text-[#94452f]", dot: "bg-[#c9744f]" },
  blush: { panel: "bg-[#f8ecea]", ink: "text-rose-ink", dot: "bg-rose" },
  champagne: { panel: "bg-[#f1e8d8]", ink: "text-gold-ink", dot: "bg-gold" },
  sacred: { panel: "forest text-ivory", ink: "text-[#e2c896]", dot: "bg-[#e2c896]", dark: true },
};
