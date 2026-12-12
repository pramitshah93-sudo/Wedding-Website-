/**
 * ANNOUNCEMENTS — a gentle banner at the top of every page.
 * Only shows when `active: true` and there is a message. Use for real updates only,
 * e.g. { active: true, message: "Updated timing for Sangeet Sandhya: 8:00 PM onwards.", link: "/schedule" }
 */
export const announcement = {
  active: false,
  message: "",
  link: "" as string,
};

/** Post-wedding memory book content. Sections with no content stay hidden. */
export const memoryBook = {
  title: "Our Forever Has Begun",
  lines: ["Two unforgettable days.", "Countless beautiful memories.", "A lifetime of gratitude."],
  thanks: "Thank you for being part of our story.",
  weddingAlbum: [] as string[], // photo ids
  weddingFilmYoutubeId: "",
};
