/**
 * WEDDING IDENTITY & SITE SETTINGS — the single source of truth for names, dates,
 * taglines, links and feature switches. Edit values here; every page updates.
 */

export const site = {
  /** The public address once a domain is connected (used for WhatsApp previews and calendar links). */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  couple: {
    displayName: "Pramit & Rupali",
    groom: { firstName: "Pramit", fullName: "Pramit Shah", city: "Ahmedabad", heritage: "Gujarati" },
    bride: { firstName: "Rupali", fullName: "Rupali Somani", city: "Mumbai", heritage: "Marwari Maheshwari" },
  },

  city: "Vadodara",
  region: "Vadodara, Gujarat",
  country: "India",

  /** Display strings for the dates. The exact times live in events.ts. */
  dates: {
    short: "26 & 27 February 2027",
    numeric: "26 · 27 · 02 · 2027",
    signature: "27.02.27",
    day1: { iso: "2027-02-26", label: "Friday, 26 February 2027", short: "26 Feb", weekday: "Friday" },
    day2: { iso: "2027-02-27", label: "Saturday, 27 February 2027", short: "27 Feb", weekday: "Saturday" },
  },

  hashtag: "#WrittenInFate",

  lines: {
    brand: "Some stories are written in fate.",
    secondary: "Two cities. Two cultures. One forever.",
    editorial: "From Ahmedabad and Mumbai, to a forever that begins in Vadodara.",
    opening: "Every forever begins somewhere.",
  },

  /** Rupali's original words for The PR Archive. Keep exactly as written. */
  archivePoem: [
    "Some stories are written in fate,",
    "some memories made along the way. ♡",
    "From our first chapter to forever,",
    "every little moment, archived.",
  ],
  archiveSignature: "Pramit × Rupali | 27.02.27",

  instagram: {
    name: "The PR Archive",
    handle: "@theprarchive_",
    url: "https://www.instagram.com/theprarchive_/",
  },

  /** WhatsApp share message. {url} is replaced with the website address. */
  shareMessage:
    "With immense happiness, we invite you to celebrate the wedding of Pramit & Rupali on 26 & 27 February 2027 in Vadodara.\n\nDiscover our story, wedding celebrations and guest information here:\n{url}\n\nWith love,\nPramit & Rupali\n#WrittenInFate",
} as const;

/**
 * FEATURE SWITCHES — turn sections on or off without touching any design code.
 */
export const features = {
  /** Brief opening invitation on first visit to the home page. */
  openingInvitation: true,

  /**
   * Which state the website shows.
   *  "auto"   — decides from the current time in India (recommended)
   *  "before" — countdown & invitation
   *  "live"   — wedding-day "Up next" experience
   *  "post"   — "Our Forever Has Begun" memory book
   */
  mode: "auto" as "auto" | "before" | "live" | "post",

  /** When "auto" switches to the memory book (India time). */
  postWeddingFrom: "2027-02-28T12:00:00+05:30",

  /** Family review tools on /review (protected by REVIEW_PASSWORD). Switch off before guest launch. */
  familyReview: true,

  /** Optional background music. Stays hidden until a licensed/personal audio file is added. */
  music: { enabled: false, src: "" as string, title: "" as string },

  /** Future cinematic films. Leave src empty until a real video exists — nothing is shown. */
  heroFilm: { enabled: false, mp4: "", webm: "", poster: "" },
  storyFilm: { enabled: false, youtubeId: "", title: "Watch Our Story" },

  /** Allow `?at=2027-02-27T18:00:00+05:30` to preview the live/post states. Harmless; client-side only. */
  allowTimePreview: true,
};

/**
 * FAMILY REVIEW — where feedback goes. No guest data is stored on the website.
 * whatsappNumber: international format without + or spaces, e.g. "919800000000".
 * If left empty, the feedback opens WhatsApp so the reviewer can pick who to send it to.
 */
export const review = {
  whatsappNumber: "",
  externalFormUrl: "",
  categories: [
    "Story",
    "Family details",
    "Wedding functions",
    "Venues",
    "Accommodation",
    "Photography",
    "Design",
    "Other",
  ],
};
