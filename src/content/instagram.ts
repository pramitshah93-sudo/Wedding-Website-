/**
 * THE PR ARCHIVE — curated Instagram posts (no live feed, no login, no tokens).
 * Add approved posts: { url: "https://www.instagram.com/p/XXXX/", photo: "<photo id from photos.ts>", caption: "..." }
 * The section shows a small film strip only when posts are listed here.
 */
export const instagramPosts: { url: string; photo: string; caption?: string }[] = [];

export const archiveSection = {
  title: "The PR Archive",
  subtitle: "A little archive of everything that makes us, us.",
  copy: [
    "From the first chapter to the wedding bells, and all the beautiful chapters that follow.",
    "Follow our journey, relive our favourite memories and be part of the celebrations as our story unfolds.",
  ],
};
