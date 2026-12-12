import type { Metadata } from "next";
import Link from "next/link";
import { Venues } from "@/components/sections/Venues";
import { Stay } from "@/components/sections/Stay";
import { FAQ, Coordination } from "@/components/sections/Guide";
import { events, effective } from "@/content/events";
import { venues } from "@/content/venues";

export const metadata: Metadata = {
  title: "Guest Guide",
  description: "Venues, accommodation, coordination and answers for guests at the wedding of Pramit & Rupali.",
};

export default function GuidePage() {
  const firstOf = (d: 1 | 2) => events.find((e) => e.day === d)!;
  return (
    <>
      <div className="px-5 pb-6 pt-28 text-center md:pt-36">
        <p className="eyebrow">Pramit &amp; Rupali · 26 &amp; 27 February 2027</p>
        <h1 className="font-display mt-5 text-[3rem] leading-none text-forest md:text-7xl">Guest Guide</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink/90">Everything you need to know about when and where to join us in Vadodara.</p>
        <div className="mx-auto mt-10 grid max-w-3xl gap-4 text-left sm:grid-cols-2">
          {([1, 2] as const).map((d) => {
            const e = firstOf(d);
            const dayVenues = [...new Set(events.filter((x) => x.day === d).map((x) => venues[x.venueId].name))];
            return (
              <Link key={d} href={`/schedule?day=${d}`} className="rounded-[1.1rem] border border-forest/15 bg-porcelain px-6 py-5 transition-colors hover:border-forest/40">
                <span className="font-display block text-3xl text-forest">{d === 1 ? "Friday, 26 Feb" : "Saturday, 27 Feb"}</span>
                <span className="mt-1 block text-[0.98rem] text-ink">
                  Begins {effective(e).time} · {dayVenues.join(" → ")}
                </span>
                <span className="mt-2 block text-sm font-semibold text-rose-ink">View the day →</span>
              </Link>
            );
          })}
        </div>
      </div>
      <Venues />
      <Stay />
      <Coordination />
      <FAQ />
    </>
  );
}
