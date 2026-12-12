/**
 * IMAGE REGISTRY — every photograph used on the website.
 *
 * To add a photo:
 *   1. node scripts/process-photo.mjs <your-file.jpg> <short-name>   (strips location data, resizes)
 *   2. Add an entry below with status "published".
 *
 * focal: CSS object-position, "x% y%" — keep both faces inside the crop on phones.
 * status: "published" shows it, "draft" keeps it off the website.
 * Categories with no published photos are hidden automatically.
 */

export type GalleryCategory =
  | "The Early Chapters"
  | "Our Roka"
  | "Family Moments"
  | "Pre-Wedding"
  | "Wedding Celebrations"
  | "Behind the Scenes";

export type Photo = {
  id: string;
  src: string;
  title: string;
  chapter: string | null; // story chapter id, if any
  orientation: "portrait" | "landscape" | "square";
  width: number;
  height: number;
  alt: string;
  focal: string;
  order: number;
  status: "published" | "draft";
  category: GalleryCategory;
  caption?: string;
};

export const photos: Photo[] = [
  {
    id: "golden-hour-bouquet",
    src: "/photos/golden-hour-bouquet.jpg",
    title: "Golden hour",
    chapter: null,
    orientation: "portrait",
    width: 1500,
    height: 2000,
    alt: "Pramit and Rupali smiling at each other in warm evening sunlight, holding a bouquet of red roses among green trees.",
    focal: "52% 42%",
    order: 1,
    status: "published",
    category: "The Early Chapters",
  },
  {
    id: "skyline-evening",
    src: "/photos/skyline-evening.jpg",
    title: "Above the city",
    chapter: "a-little-magic",
    orientation: "portrait",
    width: 1125,
    height: 2000,
    alt: "Pramit and Rupali standing together beneath copper pendant lights, a wide city view through the glass behind them.",
    focal: "52% 62%",
    order: 2,
    status: "published",
    category: "The Early Chapters",
  },
  {
    id: "better-together",
    src: "/photos/better-together.jpg",
    title: "Better together",
    chapter: "worlds-together",
    orientation: "portrait",
    width: 960,
    height: 1280,
    alt: "Rupali in a rust lehenga and Pramit in a rose kurta, standing before a floral arch with a glowing 'Better Together' sign.",
    focal: "50% 36%",
    order: 3,
    status: "published",
    category: "Family Moments",
  },
  {
    id: "gilded-arches",
    src: "/photos/gilded-arches.jpg",
    title: "Gilded arches",
    chapter: "little-things",
    orientation: "portrait",
    width: 1500,
    height: 2000,
    alt: "Pramit and Rupali standing close together in an elegant ivory and brass interior.",
    focal: "55% 45%",
    order: 4,
    status: "published",
    category: "The Early Chapters",
  },
  {
    id: "marble-colonnade",
    src: "/photos/marble-colonnade.jpg",
    title: "The colonnade",
    chapter: "across-cities",
    orientation: "portrait",
    width: 1500,
    height: 2000,
    alt: "Pramit and Rupali smiling side by side in a long colonnade of marbled pillars on a chequered floor.",
    focal: "50% 45%",
    order: 5,
    status: "published",
    category: "The Early Chapters",
  },
  {
    id: "evening-together",
    src: "/photos/evening-together.jpg",
    title: "An evening out",
    chapter: "making-memories",
    orientation: "portrait",
    width: 1500,
    height: 2000,
    alt: "Pramit and Rupali laughing together in a warmly lit room, Rupali holding Pramit's arm.",
    focal: "52% 32%",
    order: 6,
    status: "published",
    category: "The Early Chapters",
  },
];

export const heroPhotoId = "golden-hour-bouquet";

export const published = () => photos.filter((p) => p.status === "published").sort((a, b) => a.order - b.order);
export const photoById = (id: string | null | undefined) => (id ? photos.find((p) => p.id === id && p.status === "published") ?? null : null);
