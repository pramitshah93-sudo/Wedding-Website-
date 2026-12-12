/**
 * WEDDING PROGRAMME — the official schedule. All times are India Standard Time (+05:30).
 *
 * To change a timing: edit `start` (exact moment) AND `time` (what guests read).
 * For a wedding-day change, you can also set `update` — guests then see a gentle
 * "Updated timing" note on that function (and you can add an announcement).
 *
 * No end times are invented: calendar entries mark the start only.
 * `dressCode` stays hidden until real instructions exist.
 */
import type { VenueId } from "./venues";

export type Accent = "marigold" | "rose" | "midnight" | "sage" | "festive" | "blush" | "champagne" | "sacred";

export type WeddingEvent = {
  id: string;
  day: 1 | 2;
  start: string; // ISO with +05:30
  time: string; // display label
  title: string;
  subtitle: string;
  description: string;
  venueId: VenueId;
  /** Baraat only: the procession departs from a separate, configurable point. */
  departsFromBaraatPoint?: boolean;
  /** Events sharing a group happen at the same time (shown side by side). */
  parallelGroup?: string;
  accent: Accent;
  /** The most meaningful ceremony — given special treatment. */
  ceremonial?: boolean;
  dressCode?: string | null;
  update?: { time: string; start: string; note?: string } | null;
};

export const dayThemes = {
  1: { title: "Let the Celebrations Begin", label: "Day One" },
  2: { title: "The Beginning of Forever", label: "Day Two" },
} as const;

export const events: WeddingEvent[] = [
  {
    id: "haldi",
    day: 1,
    start: "2027-02-26T10:30:00+05:30",
    time: "10:30 AM",
    title: "Haldi · Phoolon Ki Holi · Pool Party",
    subtitle: "A morning painted in happiness.",
    description:
      "Let the festivities begin with the vibrant colours of Haldi, the beauty of flowers, laughter and joyful poolside celebrations with our favourite people.",
    venueId: "waves-club",
    accent: "marigold",
    dressCode: null,
  },
  {
    id: "tilak-sagai",
    day: 1,
    start: "2027-02-26T16:30:00+05:30",
    time: "4:30 PM",
    title: "Tilak & Sagai",
    subtitle: "Beautiful traditions, beautiful beginnings.",
    description:
      "Join us as our families come together to celebrate cherished traditions and the beautiful promise of a shared future.",
    venueId: "waves-club",
    accent: "rose",
    dressCode: null,
  },
  {
    id: "sangeet",
    day: 1,
    start: "2027-02-26T19:30:00+05:30",
    time: "7:30 PM onwards",
    title: "Sangeet Sandhya",
    subtitle: "A night to dance, laugh and remember.",
    description:
      "An evening filled with music, performances, laughter and celebration as we bring our favourite people together for a memorable night.",
    venueId: "waves-club",
    accent: "midnight",
    dressCode: null,
  },
  {
    id: "mandap-mosalu",
    day: 2,
    start: "2027-02-27T10:00:00+05:30",
    time: "10:00 AM onwards",
    title: "Mandap Muhurat & Mosalu",
    subtitle: "Blessings for a beautiful new beginning.",
    description:
      "A morning devoted to cherished rituals, family blessings and the traditions that make our celebrations meaningful.",
    venueId: "waves-club",
    parallelGroup: "day2-morning",
    accent: "sage",
    dressCode: null,
  },
  {
    id: "mayaru",
    day: 2,
    start: "2027-02-27T10:00:00+05:30",
    time: "10:00 AM onwards",
    title: "Mayaru",
    subtitle: "Celebrating the love of family.",
    description:
      "A heartfelt celebration of family bonds, traditions and blessings as we prepare for our wedding ceremony.",
    venueId: "waves-club",
    parallelGroup: "day2-morning",
    accent: "sage",
    dressCode: null,
  },
  {
    id: "baraat",
    day: 2,
    start: "2027-02-27T16:30:00+05:30",
    time: "4:30 PM",
    title: "Baraat Prasthan",
    subtitle: "Let the celebrations arrive in style.",
    description:
      "Join the groom and his loved ones in a joyful celebration filled with music, dancing and happiness.",
    venueId: "gulmohar-garden",
    departsFromBaraatPoint: true,
    accent: "festive",
    dressCode: null,
  },
  {
    id: "jaymala",
    day: 2,
    start: "2027-02-27T18:30:00+05:30",
    time: "6:30 PM",
    title: "Jaymala",
    subtitle: "A moment to cherish forever.",
    description:
      "Witness a beautiful moment as Pramit and Rupali exchange garlands surrounded by the love of their families and friends.",
    venueId: "gulmohar-garden",
    accent: "blush",
    dressCode: null,
  },
  {
    id: "reception",
    day: 2,
    start: "2027-02-27T19:30:00+05:30",
    time: "7:30 PM",
    title: "Reception",
    subtitle: "An evening of love and celebration.",
    description:
      "Join us for an elegant evening of togetherness, conversations, celebrations and unforgettable memories.",
    venueId: "gulmohar-garden",
    accent: "champagne",
    dressCode: null,
  },
  {
    id: "hastmelap",
    day: 2,
    start: "2027-02-27T23:48:00+05:30",
    time: "11:48 PM",
    title: "Hastmelap",
    subtitle: "And so, forever begins.",
    description:
      "With the blessings of our families and the warmth of our loved ones, join us as we embark on the sacred journey of marriage.",
    venueId: "gulmohar-garden",
    accent: "sacred",
    ceremonial: true,
    dressCode: null,
  },
];

/** Countdown targets. */
export const milestones = {
  celebrationsBegin: "2027-02-26T10:30:00+05:30",
  hastmelap: "2027-02-27T23:48:00+05:30",
};

/** Effective start/time, honouring any wedding-day update. */
export function effective(e: WeddingEvent) {
  return e.update ? { start: e.update.start, time: e.update.time } : { start: e.start, time: e.time };
}

export const eventsByDay = (day: 1 | 2) => events.filter((e) => e.day === day);

/** Groups parallel events into a single row for display. */
export function rowsForDay(day: 1 | 2): WeddingEvent[][] {
  const rows: WeddingEvent[][] = [];
  for (const e of eventsByDay(day)) {
    const last = rows[rows.length - 1];
    if (e.parallelGroup && last && last[0].parallelGroup === e.parallelGroup) last.push(e);
    else rows.push([e]);
  }
  return rows;
}
