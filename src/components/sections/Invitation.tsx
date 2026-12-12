import { site } from "@/content/site";
import { GoldRule, Sprig } from "../Ornaments";

export function Invitation() {
  return (
    <section id="invitation" aria-labelledby="invitation-title" className="linen relative px-6 py-24 md:py-32">
      <Sprig className="absolute left-4 top-10 hidden w-40 opacity-70 md:block" />
      <Sprig flip className="absolute bottom-10 right-4 hidden w-40 rotate-180 opacity-70 md:block" />
      <div className="mx-auto max-w-2xl text-center">
        <p className="reveal eyebrow">With the blessings of our families</p>
        <h2 id="invitation-title" className="reveal font-display mt-6 text-[2.35rem] leading-tight text-forest md:text-5xl">
          With immense happiness, we invite you to celebrate our wedding
        </h2>
        <GoldRule className="reveal mt-8" />
        <p className="reveal mt-8 text-lg leading-relaxed text-ink/90">
          Two cities, two cultures and two families are coming together in Vadodara on{" "}
          <strong className="font-semibold text-forest">26 &amp; 27 February 2027</strong>. Our celebrations would not be complete
          without you.
        </p>
        <p className="reveal font-display mt-8 text-2xl italic text-rose-ink">{site.lines.editorial}</p>
      </div>
    </section>
  );
}
