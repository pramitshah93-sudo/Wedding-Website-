import { AhmedabadArt, MumbaiArt, VadodaraArt } from "../CityArt";

const cities = {
  ahmedabad: { name: "Ahmedabad", label: "His Roots", text: "Pramit's hometown, his Gujarati heritage and the place he calls home." },
  mumbai: { name: "Mumbai", label: "Her Roots", text: "Rupali's hometown, her Marwari heritage and the city she calls home." },
  vadodara: { name: "Vadodara", label: "Our Forever", text: "The city where both families will come together to celebrate the beginning of our married life." },
};

function City({ c, art, accent = false }: { c: (typeof cities)["ahmedabad"]; art: React.ReactNode; accent?: boolean }) {
  return (
    <div className="relative flex flex-col items-center text-center">
      <div className={`relative z-10 flex items-end justify-center bg-ivory px-3 ${accent ? "h-32 w-44 md:h-36 md:w-52" : "h-24 w-32 md:h-32 md:w-40"}`}>{art}</div>
      <p className={`eyebrow mt-4 ${accent ? "" : "!text-olive-ink"}`}>{c.label}</p>
      <h3 className={`font-display mt-2 text-forest ${accent ? "text-[2.6rem] md:text-5xl" : "text-[2rem] md:text-4xl"}`}>{c.name}</h3>
      <p className="mt-3 max-w-[17rem] text-[0.95rem] leading-relaxed text-muted md:text-base">{c.text}</p>
    </div>
  );
}

/** Signature moment 2 — the golden thread joins Ahmedabad and Mumbai, then arrives in Vadodara. */
export function ThreeCities() {
  return (
    <section aria-labelledby="cities-title" className="relative overflow-hidden px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="reveal eyebrow">Two Cities. Two Cultures. One Forever.</p>
        <h2 id="cities-title" className="reveal font-display mt-5 text-[2.5rem] leading-tight text-forest md:text-6xl">
          Two Cities. One Beautiful Destiny.
        </h2>
        <div className="reveal font-display mt-6 space-y-1 text-[1.4rem] italic leading-snug text-ink/80 md:text-2xl">
          <p>His story began in Ahmedabad.</p>
          <p>Hers in Mumbai.</p>
          <p className="not-italic text-[1.15rem] leading-relaxed text-muted md:text-xl">
            And now, surrounded by the people we love, our next chapter begins in Vadodara.
          </p>
        </div>
      </div>

      {/* Desktop: Ahmedabad — Vadodara — Mumbai, threads converging on the centre */}
      <div className="draw relative mx-auto mt-20 hidden max-w-6xl md:block">
        <svg aria-hidden="true" viewBox="0 0 1200 260" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[260px] w-full">
          <path className="thread" pathLength={1} d="M250 70C380 70 400 200 520 205" />
          <path className="thread" pathLength={1} style={{ ["--d" as string]: "0.35s" }} d="M950 70C820 70 800 200 680 205" />
        </svg>
        <div className="relative grid grid-cols-3 items-start gap-8">
          <City c={cities.ahmedabad} art={<AhmedabadArt className="h-full w-auto" />} />
          <div className="pt-28">
            <City c={cities.vadodara} art={<VadodaraArt className="h-full w-auto" />} accent />
          </div>
          <City c={cities.mumbai} art={<MumbaiArt className="h-full w-auto" />} />
        </div>
      </div>

      {/* Mobile: two roots above, the thread gathers them, forever below */}
      <div className="draw relative mx-auto mt-16 max-w-md md:hidden">
        <div className="grid grid-cols-2 gap-4">
          <City c={cities.ahmedabad} art={<AhmedabadArt className="h-full w-auto" />} />
          <City c={cities.mumbai} art={<MumbaiArt className="h-full w-auto" />} />
        </div>
        <svg aria-hidden="true" viewBox="0 0 400 110" preserveAspectRatio="none" className="mt-4 block h-24 w-full">
          <path className="thread" pathLength={1} d="M100 0C100 60 170 70 196 108" />
          <path className="thread" pathLength={1} style={{ ["--d" as string]: "0.35s" }} d="M300 0C300 60 230 70 204 108" />
        </svg>
        <div className="mt-2">
          <City c={cities.vadodara} art={<VadodaraArt className="h-full w-auto" />} accent />
        </div>
      </div>
    </section>
  );
}
