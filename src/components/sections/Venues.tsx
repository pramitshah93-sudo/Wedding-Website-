import { venues, directionsFor, baraatDeparture, type Venue } from "@/content/venues";
import { Photo } from "../Photo";
import { CopyButton } from "../CopyButton";

function VenueBlock({ v, index }: { v: Venue; index: number }) {
  const d = directionsFor(v);
  return (
    <article className="reveal relative flex flex-col" aria-labelledby={`venue-${v.id}`} style={{ ["--d" as string]: `${index * 0.12}s` }}>
      {v.photo && (
        <div className="reveal-photo relative mb-8 aspect-[16/10] overflow-hidden rounded-[2px]">
          <Photo id={v.photo} sizes="(min-width:768px) 40vw, 90vw" className="absolute inset-0" />
        </div>
      )}
      <p className="font-display text-6xl font-light leading-none text-gold">0{index + 1}</p>
      <h3 id={`venue-${v.id}`} className="font-display mt-3 text-[2.6rem] leading-none text-forest md:text-5xl">
        {v.name}
      </h3>
      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.24em] text-muted">{v.city}</p>

      <dl className="mt-7 space-y-2 border-y border-forest/15 py-5">
        {v.usage.map((u) => (
          <div key={u.day} className="flex flex-wrap items-baseline justify-between gap-x-4">
            <dt className="text-lg font-semibold text-forest">{u.day}</dt>
            <dd className="text-lg text-ink">{u.label}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-5 space-y-1.5">
        {v.functions.map((f) => (
          <li key={f} className="flex items-baseline gap-3 text-[1.02rem] text-ink">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      {v.id === "gulmohar-garden" && !baraatDeparture.confirmed && (
        <p className="mt-4 text-[0.95rem] text-muted">Baraat: {baraatDeparture.pendingMessage}</p>
      )}
      {v.id === "gulmohar-garden" && baraatDeparture.confirmed && baraatDeparture.name && (
        <p className="mt-4 text-[0.95rem] text-ink">
          Baraat departs from <strong>{baraatDeparture.name}</strong>
          {baraatDeparture.mapsUrl && (
            <a href={baraatDeparture.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-quiet ml-2">
              Directions
            </a>
          )}
        </p>
      )}

      {v.address && <address className="mt-5 not-italic text-ink">{v.address}</address>}
      {v.arrivalNote && <p className="mt-3 text-[0.95rem] text-muted">{v.arrivalNote}</p>}

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a href={d.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          {d.verified ? "Get Directions" : "Find on Google Maps"}
        </a>
        {v.address && <CopyButton text={`${v.name}, ${v.address}`} className="btn btn-ghost" />}
      </div>
      {!d.verified && <p className="mt-3 text-sm text-muted">Opens a map search by venue name. The exact location pin will be added here once confirmed.</p>}
    </article>
  );
}

export function Venues({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section id="venues" aria-labelledby="venues-title" className="linen px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="reveal eyebrow">Venues</p>
        <H id="venues-title" className="reveal font-display mt-5 text-[2.6rem] leading-tight text-forest md:text-6xl">
          Where We Celebrate
        </H>
        <p className="reveal font-display mt-4 text-2xl italic text-muted">Two beautiful venues. Two unforgettable days.</p>
      </div>
      <div className="mx-auto mt-16 grid max-w-5xl gap-16 md:grid-cols-2 md:gap-20">
        {Object.values(venues).map((v, i) => (
          <VenueBlock key={v.id} v={v} index={i} />
        ))}
      </div>
    </section>
  );
}
