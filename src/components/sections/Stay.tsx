import { hotels, stayIntro, type Hotel } from "@/content/stay";
import { Photo } from "../Photo";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap gap-x-3 text-[0.98rem]">
      <dt className="font-semibold text-forest">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}

function HotelRow({ h, i }: { h: Hotel; i: number }) {
  const hasDetails = h.address || h.checkIn || h.checkOut || h.hospitalityContact || h.transport || h.instructions || h.mapsUrl;
  return (
    <li className="reveal grid grid-cols-[2.75rem_1fr] items-baseline gap-x-4 gap-y-4 border-t border-forest/15 py-8 md:grid-cols-[5rem_1fr_auto] md:py-9" style={{ ["--d" as string]: `${i * 0.1}s` }}>
      <span className="font-display text-4xl font-light text-gold">0{i + 1}</span>
      <div>
        {h.photo && (
          <div className="relative mb-5 aspect-[16/9] max-w-md overflow-hidden rounded-[2px]">
            <Photo id={h.photo} sizes="28rem" className="absolute inset-0" />
          </div>
        )}
        <h3 className="font-display text-[2.1rem] leading-tight text-forest md:text-[2.5rem]">{h.name}</h3>
        <p className="mt-1 text-sm font-semibold uppercase tracking-[0.24em] text-muted">{h.city}</p>
        {hasDetails && (
          <dl className="mt-5 space-y-1.5">
            {h.address && <Field label="Address">{h.address}</Field>}
            {h.checkIn && <Field label="Check-in">{h.checkIn}</Field>}
            {h.checkOut && <Field label="Check-out">{h.checkOut}</Field>}
            {h.transport && <Field label="Transport">{h.transport}</Field>}
            {h.instructions && <Field label="Please note">{h.instructions}</Field>}
            {h.hospitalityContact && (
              <Field label="Hospitality">
                <a className="link-quiet" href={`tel:${h.hospitalityContact.phone.replace(/\s/g, "")}`}>
                  {h.hospitalityContact.name ? `${h.hospitalityContact.name} · ` : ""}
                  {h.hospitalityContact.phone}
                </a>
              </Field>
            )}
          </dl>
        )}
      </div>
      {h.mapsUrl && (
        <a href={h.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost col-start-2 justify-self-start md:col-start-auto">
          Directions
        </a>
      )}
    </li>
  );
}

export function Stay() {
  return (
    <section id="stay" aria-labelledby="stay-title" className="px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="reveal eyebrow">Your Stay in Vadodara</p>
          <h2 id="stay-title" className="reveal font-display mt-5 text-[2.6rem] leading-tight text-forest md:text-6xl">
            {stayIntro.title}
          </h2>
          <p className="reveal mt-6 text-lg leading-relaxed text-ink/90">{stayIntro.intro}</p>
          <p className="reveal font-display mt-6 border-l border-gold pl-5 text-xl italic text-rose-ink">{stayIntro.note}</p>
        </div>
        <div>
          <p className="reveal text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-olive-ink">Designated hotels for wedding guests</p>
          <ul className="mt-4 border-b border-forest/15">
            {hotels.map((h, i) => (
              <HotelRow key={h.id} h={h} i={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
