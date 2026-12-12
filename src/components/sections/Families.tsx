import Image from "next/image";
import { families, familiesIntro } from "@/content/families";
import { Photo } from "../Photo";
import { GoldRule } from "../Ornaments";

export function Families() {
  return (
    <section id="families" aria-labelledby="families-title" className="linen relative px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="reveal eyebrow">Our Families</p>
        <h2 id="families-title" className="reveal font-display mt-5 text-[2.5rem] leading-tight text-forest md:text-6xl">
          {familiesIntro.title}
        </h2>
        <p className="reveal mx-auto mt-6 max-w-xl text-lg text-ink/90">{familiesIntro.opening}</p>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-5xl items-stretch gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-6">
        {families.map((f, i) => (
          <div key={f.id} className={`reveal flex flex-col items-center px-4 text-center ${i === 1 ? "md:order-3" : "md:order-1"}`} style={{ ["--d" as string]: `${i * 0.15}s` }}>
            {f.photo && (
              <div className="arch relative mb-8 aspect-[4/5] w-56">
                <Photo id={f.photo} sizes="14rem" className="absolute inset-0" />
              </div>
            )}
            <p className="eyebrow !text-olive-ink">{f.familyName}</p>
            <div className="font-display mt-6 space-y-1 text-[1.9rem] leading-tight text-forest md:text-[2.1rem]">
              {f.parents.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="font-display mt-6 text-xl italic text-muted">{f.relation},</p>
            <p className="font-display mt-2 text-[2.4rem] italic leading-tight text-rose-ink md:text-5xl">{f.child}</p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.28em] text-muted">{f.city}</p>
            {f.extended.length > 0 && (
              <ul className="mt-6 space-y-1 text-base text-ink/85">
                {f.extended.map((m) => (
                  <li key={m.name}>
                    {m.name} <span className="text-muted">· {m.relation}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <div className="flex items-center justify-center md:order-2 md:flex-col" aria-hidden="true">
          <span className="h-px w-16 bg-gold/60 md:h-24 md:w-px" />
          <Image src="/brand/monogram.png" alt="" width={72} height={72} className="mx-4 h-16 w-16 rounded-full md:my-4" />
          <span className="h-px w-16 bg-gold/60 md:h-24 md:w-px" />
        </div>
      </div>

      <GoldRule className="reveal mt-16" />
      <p className="reveal font-display mx-auto mt-6 max-w-xl text-center text-2xl italic text-forest">{familiesIntro.closing}</p>
    </section>
  );
}
