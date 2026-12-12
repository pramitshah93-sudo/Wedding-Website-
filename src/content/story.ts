/**
 * OUR STORY — nine chapters. DRAFT COPY pending approval from Pramit and Rupali.
 *
 * Edit text freely. Each paragraph is one string in `body`.
 * `photos`: ids from photos.ts (leave empty for a typography-led chapter).
 * `period`: keep approximate until exact dates are confirmed.
 * `layout`: how the chapter is composed — opening, portrait-left, portrait-right,
 *           promise, quote, cities, archive, finale.
 */

export type Chapter = {
  id: string;
  number: string;
  kicker: string;
  period: string;
  headline: string;
  body: string[];
  photos: string[];
  quote?: string;
  layout: "opening" | "portrait-left" | "portrait-right" | "promise" | "quote" | "cities" | "archive" | "finale";
  signoff?: string[];
};

export const storyIntro = {
  title: "Written in Fate",
  subtitle: "Every story has a beginning. Ours has become our favourite.",
};

export const chapters: Chapter[] = [
  {
    id: "beginning",
    number: "01",
    kicker: "When Fate Began Writing",
    period: "February 2026",
    headline: "The Beginning of Us",
    body: [
      "Every beautiful journey begins with something simple.",
      "For us, it began with two people from two different cities, Ahmedabad and Mumbai, getting to know each other.",
      "Neither of us could have known quite how meaningful that beginning would become.",
      "What started as a new connection gradually became something we both looked forward to, a conversation worth continuing and a person worth getting to know a little better every day.",
      "Sometimes, fate introduces you to someone without revealing just how important they will eventually become.",
      "That was the beginning of us.",
    ],
    photos: [],
    layout: "opening",
  },
  {
    id: "a-little-magic",
    number: "02",
    kicker: "A Little Magic",
    period: "The early days",
    headline: "A Little Magic, and the Beginning of Something Beautiful",
    body: [
      "There is something special about the first few meetings.",
      "The curiosity, the conversations, the excitement of getting to know someone and the little things you begin to remember about them.",
      "For us, the first meeting became the beginning of a story that continued with a second meeting and many more conversations.",
      "Somewhere along the way, getting to know each other became something more meaningful.",
      "And the ordinary moments started becoming memories.",
    ],
    photos: ["skyline-evening"],
    quote: "A little magic and the beginning of us.",
    layout: "portrait-right",
  },
  {
    id: "worlds-together",
    number: "03",
    kicker: "From Two People to Two Families",
    period: "Before our Roka",
    headline: "When Our Worlds Came Together",
    body: [
      "Our story was never only about the two of us.",
      "It was also about two families getting to know one another, sharing conversations and gradually becoming part of a shared journey.",
      "Ahmedabad met Mumbai. Gujarati traditions met Marwari traditions.",
      "With the love and blessings of our families, what had begun as a connection between two people started to become the foundation of something bigger.",
      "Two families were preparing to become one extended family.",
    ],
    photos: ["better-together"],
    layout: "portrait-left",
  },
  {
    id: "roka",
    number: "04",
    kicker: "A Promise of Forever",
    period: "Mid-2026",
    headline: "The Roka — Our First Beautiful Promise",
    body: [
      "Every journey has a moment that makes everything feel a little more real.",
      "For us, the Roka was one of those moments.",
      "Surrounded by our families and their blessings, we celebrated the promise of a shared future.",
      "It was the beginning of a new chapter, one filled with excitement, anticipation and countless little plans for the life ahead.",
      "From that moment, we had something even more beautiful to look forward to.",
    ],
    signoff: ["Our wedding.", "Our home.", "Our forever."],
    photos: [],
    layout: "promise",
  },
  {
    id: "little-things",
    number: "05",
    kicker: "Six Months of Us",
    period: "August 2026",
    headline: "Happiness in the Little Things",
    body: [
      "Love isn't always found in grand gestures.",
      "Sometimes, it is in a thoughtful surprise on an ordinary day, a conversation after a long day of work, a little teasing, or simply knowing that someone is thinking about you.",
      "By August, we were celebrating six months of having each other in our lives.",
      "A surprise dessert became one of those little reminders that happiness doesn't always need a special occasion.",
      "The best part of our journey was becoming familiar with the everyday things that made us, us.",
    ],
    quote: "The little things were never really little.",
    photos: ["gilded-arches"],
    layout: "quote",
  },
  {
    id: "across-cities",
    number: "06",
    kicker: "Love Across Cities",
    period: "September 2026 onwards",
    headline: "Different Cities. Closer Hearts.",
    body: [
      "With one of us in Ahmedabad and the other in Mumbai, our story continued across cities, busy schedules and eagerly awaited opportunities to meet.",
      "There were countless conversations, video calls, weekend plans and little things to look forward to.",
      "Even the simplest experiences became special because we were sharing them with each other.",
      "From visits between cities to the excitement of planning our first movie together, we were collecting memories in our own way.",
      "Distance was part of our journey, but it never defined our story.",
    ],
    photos: ["marble-colonnade"],
    layout: "cities",
  },
  {
    id: "making-memories",
    number: "07",
    kicker: "The Art of Making Memories",
    period: "The months leading up to our wedding",
    headline: "Building Something Beautiful, Together",
    body: [
      "As the wedding drew closer, our days gradually filled with conversations about the celebrations, photographs, outfits, music, traditions and all the little details that would make our wedding feel like us.",
      "There was something beautiful about imagining the future together.",
      "Through every plan and decision, the most important thing remained the same: celebrating the beginning of our life together, surrounded by the people we love.",
      "The wedding was becoming more than a date on the calendar.",
      "It was becoming a collection of memories in the making.",
    ],
    photos: ["evening-together"],
    layout: "portrait-left",
  },
  {
    id: "pr-archive",
    number: "08",
    kicker: "The PR Archive",
    period: "November 2026",
    headline: "A Little Archive of Us",
    body: [
      "Some memories deserve a little corner of their own.",
      "And so, The PR Archive became our way of preserving the moments that make our story special.",
      "From early memories to wedding countdowns and everything that lies ahead, it is our little collection of moments worth remembering.",
      "Not just a wedding album. A lifetime in the making.",
    ],
    photos: [],
    layout: "archive",
  },
  {
    id: "forever-begins",
    number: "09",
    kicker: "And So, Forever Begins",
    period: "26 & 27 February 2027",
    headline: "The Beginning of Our Forever",
    body: [
      "A Gujarati family from Ahmedabad. A Marwari family from Mumbai.",
      "And a beautiful celebration in Vadodara, bringing together everything we love about our families, our traditions and our journey.",
      "What began with getting to know each other is now becoming the beginning of a lifetime together.",
      "As we prepare to celebrate this beautiful milestone, we cannot imagine it without the people who have been part of our lives.",
      "Our next chapter begins with all of you.",
    ],
    signoff: ["With love,", "Pramit & Rupali"],
    photos: [],
    layout: "finale",
  },
];
