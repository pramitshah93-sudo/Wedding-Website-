/**
 * VENUES — one entry per venue. Every event points at a venue by its id,
 * so updating an address or map link here updates the whole website.
 *
 * Leave a field as null until it is verified. Unverified fields are hidden.
 * `mapsUrl` must be a verified Google Maps link (share → copy link from the exact pin).
 * Until then, a clearly labelled *search* link is offered instead.
 */

export type Venue = {
  id: VenueId;
  name: string;
  city: string;
  address: string | null;
  mapsUrl: string | null;
  photo: string | null; // photo id from photos.ts
  arrivalNote: string | null;
  usage: { day: string; label: string }[];
  functions: string[];
};

export type VenueId = "waves-club" | "gulmohar-garden";

export const venues: Record<VenueId, Venue> = {
  "waves-club": {
    id: "waves-club",
    name: "Waves Club",
    city: "Vadodara, Gujarat",
    address: null,
    mapsUrl: null,
    photo: null,
    arrivalNote: null,
    usage: [
      { day: "26 February", label: "All celebrations" },
      { day: "27 February", label: "Morning ceremonies" },
    ],
    functions: [
      "Haldi, Phoolon Ki Holi & Pool Party",
      "Tilak & Sagai",
      "Sangeet Sandhya",
      "Mandap Muhurat & Mosalu",
      "Mayaru",
    ],
  },
  "gulmohar-garden": {
    id: "gulmohar-garden",
    name: "Gulmohar Garden",
    city: "Vadodara, Gujarat",
    address: null,
    mapsUrl: null,
    photo: null,
    arrivalNote: null,
    usage: [{ day: "27 February", label: "Evening wedding celebrations" }],
    functions: ["Baraat", "Jaymala", "Reception", "Hastmelap"],
  },
};

/**
 * Baraat assembly & departure point. Kept separate from the wedding venue on purpose.
 * Set `confirmed: true` and fill in the details once decided.
 */
export const baraatDeparture = {
  confirmed: false,
  name: null as string | null,
  address: null as string | null,
  mapsUrl: null as string | null,
  pendingMessage: "Assembly and departure point will be shared closer to the day.",
};

/** A Google Maps *search* for the venue name — used only while no verified pin exists. */
export function mapsSearchUrl(v: Venue) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${v.name}, ${v.city}`)}`;
}

export function directionsFor(v: Venue): { href: string; verified: boolean } {
  if (v.mapsUrl) return { href: v.mapsUrl, verified: true };
  return { href: mapsSearchUrl(v), verified: false };
}
