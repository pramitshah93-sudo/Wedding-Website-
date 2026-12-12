import type { Metadata } from "next";
import Link from "next/link";
import { Schedule } from "@/components/schedule/Schedule";
import { venues, directionsFor } from "@/content/venues";

export const metadata: Metadata = {
  title: "Wedding Schedule",
  description: "The wedding programme of Pramit & Rupali — 26 & 27 February 2027, Waves Club and Gulmohar Garden, Vadodara.",
};

export default function SchedulePage() {
  return (
    <div className="px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <Schedule defaultView="glance" headingLevel={1} />
      <aside aria-label="Venues" className="no-print mx-auto mt-20 grid max-w-5xl gap-6 border-t border-forest/15 pt-12 md:grid-cols-2">
        {Object.values(venues).map((v) => {
          const d = directionsFor(v);
          return (
            <div key={v.id} className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display text-3xl text-forest">{v.name}</p>
                <p className="text-sm text-muted">{v.usage.map((u) => `${u.day}: ${u.label}`).join(" · ")}</p>
              </div>
              <a href={d.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                {d.verified ? "Directions" : "Find on Maps"}
              </a>
            </div>
          );
        })}
        <p className="text-sm text-muted md:col-span-2">
          More details in the <Link href="/guide" className="link-quiet text-forest">Guest Guide</Link>.
        </p>
      </aside>
    </div>
  );
}
