# Content checklist

What is confirmed, what is pending, and where to put it when it arrives. Pending items are hidden or shown with a truthful “will be shared” message — nothing on the site is invented.

## ✅ Confirmed and live

- Names: Pramit Shah & Rupali Somani · display name “Pramit & Rupali”
- Dates: Friday 26 & Saturday 27 February 2027 · Vadodara, Gujarat
- Hashtag #WrittenInFate · Instagram @theprarchive_ (QR generated from the exact URL and verified)
- Rupali's PR Archive lines, used word for word
- Full programme, nine entries, all IST:
  - 26 Feb, Waves Club: Haldi · Phoolon Ki Holi · Pool Party 10:30 AM · Tilak & Sagai 4:30 PM · Sangeet Sandhya 7:30 PM onwards
  - 27 Feb, Waves Club (same time): Mandap Muhurat & Mosalu 10:00 AM onwards · Mayaru 10:00 AM onwards
  - 27 Feb, Gulmohar Garden: Baraat Prasthan 4:30 PM · Jaymala 6:30 PM · Reception 7:30 PM · **Hastmelap 11:48 PM**
- Countdown to 26 Feb 2027, 10:30 AM IST
- Families: Bhavesh & Chetna Shah (Ahmedabad) · Rajkumar & Jeevanben Somani (Mumbai)
- Hotels named: Regenta Baroda, Fun & Fun Baroda, Lemon Tree (Vadodara)
- Coordination & RSVP: Tulip Touch Events
- Six genuine photographs of Pramit & Rupali (metadata stripped) and the official logo

## ⏳ Pending — please confirm or supply

| Item | Where it goes |
|---|---|
| **Approval of all nine story chapters** by Pramit and Rupali | `src/content/story.ts` |
| Exact dates: first meeting, second meeting, Roka, family meetings (chapters use “February 2026”, “Mid-2026” etc. for now) | `story.ts` → `period` |
| Which photo is from which occasion (e.g. is the “Better Together” photo from the Roka?) | `photos.ts` → `category`, `chapter` |
| Roka photographs and family photographs (chapter 04 is typography-led until then) | `scripts/process-photo.mjs` → `photos.ts`, `story.ts`, `families.ts` |
| Professional pre-wedding photographs | same as above; “Pre-Wedding” gallery category appears automatically |
| Pre-wedding film / hero video | `site.ts` → `features.heroFilm`, `features.storyFilm` |
| Waves Club — verified address & Google Maps link | `venues.ts` |
| Gulmohar Garden — verified address & Google Maps link | `venues.ts` |
| Baraat assembly & departure point (kept separate from Gulmohar Garden) | `venues.ts` → `baraatDeparture` |
| Official hotel names, addresses, maps, check-in/out, transport | `stay.ts` |
| Tulip Touch Events phone / WhatsApp numbers (and a separate hospitality contact if any) | `coordination.ts` |
| Any dress codes (none are shown until supplied) | `events.ts` → `dressCode` |
| Approval of the welcome lines **पधारो सा** (Padharo Sa) and **આપનું સ્વાગત છે** (Aapnu Swagat Chhe) | `src/components/sections/Cultures.tsx` |
| WhatsApp number for family feedback (optional — otherwise reviewers choose who to send to) | `site.ts` → `review.whatsappNumber` |
| Approved Instagram post links (optional) | `instagram.ts` |
| Licensed or personal music (optional — control stays hidden until then) | `site.ts` → `features.music` |
| Final custom domain | Vercel settings + `NEXT_PUBLIC_SITE_URL` |

## Before the official guest launch

- [ ] Story approved by both of you
- [ ] Both venue addresses and map pins verified (tap each “Directions” button on a phone)
- [ ] Baraat departure point confirmed
- [ ] Coordination numbers added
- [ ] `features.familyReview = false` in `site.ts`, and remove `REVIEW_PASSWORD` in Vercel
- [ ] Remove `SITE_PASSWORD` in Vercel if the site should open without a password
- [ ] Send the link to yourself on WhatsApp and check the preview card
