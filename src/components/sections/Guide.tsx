import { faqs } from "@/content/faq";
import { coordination } from "@/content/coordination";

export function Coordination() {
  return (
    <section id="coordination" aria-labelledby="coord-title" className="blush-wash px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="reveal eyebrow">RSVP &amp; Coordination</p>
        <h2 id="coord-title" className="reveal font-display mt-5 text-[2.4rem] leading-tight text-forest md:text-[3.4rem]">
          {coordination.title}
        </h2>
        <div className="reveal mt-7 space-y-4 text-lg leading-relaxed text-ink/90">
          {coordination.copy.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="reveal mx-auto mt-12 max-w-md rounded-t-[14rem] border border-gold/50 bg-porcelain/80 px-8 pb-12 pt-24">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-muted">{coordination.role}</p>
          <p className="font-display mt-3 text-4xl text-forest">{coordination.agency}</p>
          {coordination.contacts.length === 0 ? (
            <p className="mt-4 text-base text-muted">{coordination.pendingMessage}</p>
          ) : (
            <ul className="mt-6 space-y-5">
              {coordination.contacts.map((c) => {
                const digits = c.phone.replace(/[^\d+]/g, "");
                return (
                  <li key={c.phone}>
                    <p className="text-sm font-semibold text-forest">
                      {c.label}
                      {c.name ? ` · ${c.name}` : ""}
                    </p>
                    <div className="mt-2 flex flex-wrap justify-center gap-2">
                      <a href={`tel:${digits}`} className="btn btn-primary !min-h-11">Call {c.phone}</a>
                      {c.whatsapp && (
                        <a href={`https://wa.me/${digits.replace("+", "")}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-11">
                          WhatsApp
                        </a>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export function FAQ({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section id="guide" aria-labelledby="guide-title" className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="reveal eyebrow">Guest Guide</p>
          <H id="guide-title" className="reveal font-display mt-5 text-[2.6rem] leading-tight text-forest md:text-6xl">
            Good to Know
          </H>
        </div>
        <div className="mt-12 border-t border-forest/15">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-forest/15">
              <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-left">
                <span className="font-display text-[1.45rem] leading-snug text-forest md:text-[1.65rem]">{f.q}</span>
                <svg aria-hidden="true" viewBox="0 0 20 20" className="faq-plus h-5 w-5 shrink-0 text-gold transition-transform duration-300">
                  <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </summary>
              <p className="pb-6 pr-10 text-lg leading-relaxed text-ink/90">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
