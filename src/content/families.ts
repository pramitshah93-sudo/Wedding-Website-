/**
 * FAMILIES — names exactly as supplied. Add members to `extended` later if wished.
 * `photo` takes a photo id from photos.ts once an approved family photo exists.
 */
export const familiesIntro = {
  title: "Two Families. One Beautiful Beginning.",
  opening:
    "With the blessings of our parents and the love of our families, we invite you to be part of our most beautiful celebration.",
  closing: "Your presence and blessings will make our celebrations truly special.",
};

export const families = [
  {
    id: "shah",
    familyName: "The Shah Family",
    parents: ["Bhavesh Shah", "Chetna Shah"],
    relation: "Together with their beloved son",
    child: "Pramit Shah",
    city: "Ahmedabad",
    photo: null as string | null,
    extended: [] as { name: string; relation: string }[],
  },
  {
    id: "somani",
    familyName: "The Somani Family",
    parents: ["Rajkumar Somani", "Jeevanben Somani"],
    relation: "Together with their beloved daughter",
    child: "Rupali Somani",
    city: "Mumbai",
    photo: null as string | null,
    extended: [] as { name: string; relation: string }[],
  },
];
