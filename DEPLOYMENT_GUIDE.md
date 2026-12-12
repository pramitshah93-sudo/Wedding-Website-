# Deployment guide

Plain-language steps for hosting, previewing, updating and restoring the website. Nothing here costs money unless you choose a paid option; the domain is the only purchase.

## 1. Host it on Vercel (free Hobby plan is enough)

1. Go to <https://vercel.com> and sign in with GitHub.
2. **Add New → Project → Import** `Wedding-Website-`.
3. Framework is detected as Next.js. Leave the build settings as they are.
4. Under **Environment Variables**, add:
   - `REVIEW_PASSWORD` — a password for the family review page (`/review`).
   - `SITE_PASSWORD` — *optional*, protects the **whole** site while only family should see it.
   - `NEXT_PUBLIC_SITE_URL` — your final address once you have a domain, e.g. `https://pramitandrupali.com` (no trailing slash).
5. **Deploy.** You get a free address such as `wedding-website.vercel.app`.

Set **Production Branch** to `main` (Project → Settings → Git). Every merge into `main` then updates the live site automatically.

## 2. Connect a custom domain

1. Buy the domain from any registrar (GoDaddy, Namecheap, Google/Squarespace, Hostinger…).
2. Vercel → Project → **Settings → Domains → Add** → type the domain.
3. Vercel shows one or two DNS records (an `A` record and/or a `CNAME`). Add exactly those at your registrar.
4. Wait for the green tick (minutes to a few hours). HTTPS is automatic.
5. Set `NEXT_PUBLIC_SITE_URL` to the new domain and redeploy, so WhatsApp previews and calendar links use it.

The public link never changes when you update content later.

## 3. Family review (before the guest launch)

- Share `https://<your-site>/review` with immediate family, plus the `REVIEW_PASSWORD`. The browser asks for a username and password — any username works (e.g. `family`).
- They see the **real** website with a **Leave feedback** button. They choose the section and topic, write a note, and it opens WhatsApp ready to send (to the number in `site.ts → review.whatsappNumber`, or to whoever they pick). Nothing is stored on the website and nothing is shown publicly.
- If you also want the main site hidden from everyone else for now, set `SITE_PASSWORD`. Note: **WhatsApp can't show a link preview for a password-protected site**, so remove it before sending the link to guests.
- `noindex` keeps the site out of Google, but anyone with the link can open it unless a password is set. An unlisted link is not private.

Turn review off before launch: set `features.familyReview = false` in `src/content/site.ts` and delete `REVIEW_PASSWORD` in Vercel.

## 4. Preview changes before they go live

1. Make changes on a branch (Claude Code does this for you) and open a pull request.
2. Vercel posts a **Preview** link on the pull request — a private copy of the site with the changes.
3. Check it on your phone. When happy, **merge** the pull request into `main`. The live site updates in about a minute.

## 5. Publishing everyday updates

Edit files in `src/content/` (see `README.md` for which file holds what), commit to a branch, open a pull request, check the preview, merge. Photos: always run `node scripts/process-photo.mjs` first so location data is removed.

Wedding-day timing change:
1. In `src/content/events.ts`, add to the function: `update: { time: "8:00 PM onwards", start: "2027-02-26T20:00:00+05:30", note: "Updated timing" }`.
2. In `src/content/announcements.ts`, set `active: true` and the message.
3. Merge. Guests see the new time everywhere (schedule, “Up next”, calendar files) and a banner at the top.

## 6. Restore an earlier version

- Fastest: Vercel → Project → **Deployments** → pick an earlier deployment → **⋯ → Promote to Production** (instant rollback).
- Permanent: on GitHub, open the merged pull request → **Revert** → merge the revert.

## 7. After the wedding

The site turns into a memory book automatically after `features.postWeddingFrom` (28 Feb 2027, 12:00 PM IST): the countdown and RSVP/accommodation prompts disappear and “Our Forever Has Begun” appears. To control it manually, set `features.mode` to `"post"` (or `"before"`, `"live"`). Add wedding photos with the photo script and the category “Wedding Celebrations”.

## 8. WhatsApp link previews

The preview image is `public/og.jpg` (1200×630). WhatsApp caches previews: if you change it, the old one may keep showing for a while for links already shared. Sending the link with a small change (e.g. `?v=2`) shows the new preview.
