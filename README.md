# Pramit & Rupali — Written in Fate

The wedding website of **Pramit Shah & Rupali Somani** · 26 & 27 February 2027 · Vadodara, Gujarat.

Version 2: a cinematic, story-led invitation that stays practical for guests on their phones.

- **Home** (`/`) — opening invitation, hero, invitation, countdown, Two Cities, Our Story (nine chapters), Two Cultures, Our Families, Celebrations, Gallery, The PR Archive, Venues, Accommodation, Guest Guide, Coordination, closing.
- **Schedule** (`/schedule`) — the programme “at a glance”, printable, with calendar downloads. Opens straight to a day with `/schedule?day=2`.
- **Guest Guide** (`/guide`) — venues, accommodation, RSVP & coordination, FAQs.
- **Family review** (`/review`) — the real website plus a “Leave feedback” button. Password protected.

Direct links (`/schedule`, `/guide`, `/#celebrations` …) skip the opening animation, and so do returning visitors.

---

## Where everything lives — edit these files, nothing else

All names, dates, timings and text come from **`src/content/`**. Change a value once and every page updates.

| What you want to change | File |
|---|---|
| Names, dates, taglines, hashtag, Instagram, share message, **feature switches** | `src/content/site.ts` |
| Function timings, descriptions, wedding-day timing updates | `src/content/events.ts` |
| Venue addresses, Google Maps links, Baraat departure point | `src/content/venues.ts` |
| Our Story chapters (text, periods, which photo) | `src/content/story.ts` |
| Family names | `src/content/families.ts` |
| Hotels (address, check-in, contacts…) | `src/content/stay.ts` |
| Tulip Touch Events contact numbers | `src/content/coordination.ts` |
| Guest Guide questions | `src/content/faq.ts` |
| Photographs (registry: title, alt text, focal point, order, published/draft) | `src/content/photos.ts` |
| Instagram post links for the archive strip | `src/content/instagram.ts` |
| Wedding-day announcement banner, post-wedding memory book | `src/content/announcements.ts` |

Anything left `null` / empty is **hidden automatically** — the website never shows an empty card or a placeholder.

### Adding or replacing a photograph

```bash
node scripts/process-photo.mjs ~/Downloads/IMG_1234.jpg roka-family
```

This resizes the photo, converts it for the web and **removes all hidden metadata (including GPS location)**. Then add an entry to `src/content/photos.ts` (copy an existing one). To change the hero photo, set `heroPhotoId`. To put a photo into a story chapter, add its id to that chapter's `photos` list in `story.ts`.

Never put original phone photos or WhatsApp exports straight into `public/`.

### Updating with Claude Code

Open this repository in Claude Code and ask in plain words, for example:

- “Set the Waves Club address to … and its Google Maps link to …”
- “Sangeet now starts at 8:00 PM — update the schedule and show an announcement.”
- “Add these three Roka photos to chapter 04 and the gallery under Our Roka.”
- “Tulip Touch Events contact is … (Call and WhatsApp).”

Claude Code should edit only `src/content/` (and `public/photos/` via the script), run `npm run build`, and open a pull request so you can preview before it goes live.

---

## Running it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also regenerates calendar files and the QR code)
```

Useful previews (only change what *you* see, never the live site):

- `/?at=2027-02-27T18:00:00+05:30` — see the wedding-day “Up next” view at 6 PM on 27 Feb
- `/?at=2027-03-01T10:00:00+05:30` — see the post-wedding memory book
- `/schedule?day=2&view=editorial`

## How it works

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4, fully static pages — fast and cheap to host.
- `scripts/generate.ts` runs before every build: writes `public/calendar/*.ics` from the schedule and creates `public/brand/instagram-qr.svg`, then **decodes the QR to verify** it opens `https://www.instagram.com/theprarchive_/`.
- All wedding-date logic uses India time (`+05:30`), whatever the guest's phone time zone.
- `src/proxy.ts` provides real server-side password protection (see `DEPLOYMENT_GUIDE.md`).
- `noindex` is set everywhere (meta tag and `X-Robots-Tag` header). This keeps the site out of search results but is **not** privacy — use a password for that.
- Social preview image: `public/og.jpg` (1200×630). Regenerate with `node scripts/og/make-og.cjs` after changing the hero photo.

See also: **`CONTENT_CHECKLIST.md`** (what is still pending) and **`DEPLOYMENT_GUIDE.md`** (hosting, domain, family review, updates, rollback).
