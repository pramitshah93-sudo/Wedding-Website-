"use client";
import { useState } from "react";
import { review } from "@/content/site";

const sections = [
  "Whole invitation",
  "Opening & hero",
  "Two Cities",
  "Our Story",
  "Two Cultures",
  "Our Families",
  "Celebrations / schedule",
  "Gallery",
  "The PR Archive",
  "Venues",
  "Accommodation",
  "Guest Guide & coordination",
  "Closing",
];

/**
 * Family review: composes feedback and hands it to WhatsApp (or a configured form).
 * Nothing is stored on the website, and nothing is shown publicly.
 */
export function ReviewDock() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [section, setSection] = useState(sections[0]);
  const [category, setCategory] = useState(review.categories[0]);
  const [kind, setKind] = useState("Suggestion");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const message = `Wedding website feedback\nFrom: ${name.trim() || "—"}\nSection: ${section}\nType: ${kind} · ${category}\n\n${text.trim()}`;
  const valid = text.trim().length >= 3 && text.length <= 2000;
  const wa = `https://wa.me/${review.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="no-print fixed bottom-[76px] right-4 z-50 lg:bottom-6">
      {open ? (
        <div role="dialog" aria-label="Share feedback" className="w-[min(92vw,24rem)] rounded-2xl border border-gold/40 bg-porcelain p-5 text-ink shadow-[0_24px_60px_-20px_rgba(41,44,37,0.45)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="eyebrow">Family review</p>
              <p className="font-display mt-1 text-2xl text-forest">Share your thoughts</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="min-h-10 px-2 text-sm font-semibold text-muted">
              Close
            </button>
          </div>
          <div className="mt-4 space-y-3 text-sm">
            <label className="block">
              <span className="font-semibold">Your name</span>
              <input value={name} onChange={(e) => setName(e.target.value.slice(0, 80))} className="mt-1 w-full rounded-lg border border-forest/20 bg-white px-3 py-2.5 text-base" autoComplete="name" />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="font-semibold">Section</span>
                <select value={section} onChange={(e) => setSection(e.target.value)} className="mt-1 w-full rounded-lg border border-forest/20 bg-white px-2 py-2.5 text-base">
                  {sections.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="font-semibold">Topic</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full rounded-lg border border-forest/20 bg-white px-2 py-2.5 text-base">
                  {review.categories.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
            </div>
            <fieldset className="flex flex-wrap gap-2">
              <legend className="sr-only">Type of feedback</legend>
              {["Suggestion", "Something is incorrect", "Photo change", "General"].map((k) => (
                <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${kind === k ? "border-forest bg-forest text-ivory" : "border-forest/20"}`}>
                  {k}
                </button>
              ))}
            </fieldset>
            <label className="block">
              <span className="font-semibold">Feedback</span>
              <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, 2000))} rows={4} className="mt-1 w-full rounded-lg border border-forest/20 bg-white px-3 py-2.5 text-base" />
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={valid ? wa : undefined} aria-disabled={!valid} target="_blank" rel="noopener noreferrer" className={`btn btn-primary !min-h-11 flex-1 ${valid ? "" : "pointer-events-none opacity-40"}`}>
              Send via WhatsApp
            </a>
            <button
              type="button"
              disabled={!valid}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                } catch {}
              }}
              className="btn btn-ghost !min-h-11 disabled:opacity-40"
            >
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
          {review.externalFormUrl && (
            <a href={review.externalFormUrl} target="_blank" rel="noopener noreferrer" className="link-quiet mt-3 block text-center text-sm">
              Or use the feedback form
            </a>
          )}
          <p className="mt-3 text-xs text-muted">Your message opens in WhatsApp for you to send. Nothing is saved on the website.</p>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="btn btn-primary shadow-[0_14px_30px_-12px_rgba(41,44,37,0.6)]">
          Leave feedback
        </button>
      )}
    </div>
  );
}
