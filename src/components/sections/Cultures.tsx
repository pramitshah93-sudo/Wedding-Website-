import { PatolaBand } from "../Ornaments";

export function Cultures() {
  return (
    <section aria-labelledby="cultures-title" className="blush-wash relative overflow-hidden px-5 py-24 md:py-32">
      <div aria-hidden="true" className="bandhani absolute inset-y-0 left-0 w-10 opacity-70 md:w-24" />
      <div aria-hidden="true" className="bandhani absolute inset-y-0 right-0 w-10 opacity-70 md:w-24" />

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="reveal eyebrow">Gujarati × Marwari</p>
        <h2 id="cultures-title" className="reveal font-display mt-5 text-[2.6rem] leading-tight text-forest md:text-6xl">
          Two Cultures. One Family.
        </h2>
        <div className="reveal mx-auto mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-ink/90">
          <p>The warmth of Gujarati traditions meets the richness of Marwari heritage.</p>
          <p>
            Different roots, familiar values, countless traditions and one shared celebration of love, family and togetherness.
          </p>
          <p>As our families come together, we look forward to celebrating the beauty of both cultures and creating traditions of our own.</p>
        </div>

        <div className="reveal mx-auto mt-16 max-w-3xl">
          <PatolaBand className="opacity-80" />
          <div className="grid gap-10 py-10 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8">
            <div lang="raj">
              <p className="text-[2.4rem] leading-tight text-rose-ink md:text-5xl" style={{ fontFamily: "var(--font-devanagari)" }}>
                पधारो सा
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.24em] text-muted">Padharo Sa</p>
            </div>
            <span aria-hidden="true" className="font-display hidden text-4xl text-gold md:block">
              ✦
            </span>
            <div lang="gu">
              <p className="text-[2.1rem] leading-tight text-olive-ink md:text-[2.7rem]" style={{ fontFamily: "var(--font-gujarati)" }}>
                આપનું સ્વાગત છે
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.24em] text-muted">Aapnu Swagat Chhe</p>
            </div>
          </div>
          <PatolaBand className="opacity-80" />
          <p className="font-display mt-8 text-[1.7rem] italic text-forest md:text-3xl">You are warmly welcomed.</p>
        </div>
      </div>
    </section>
  );
}
