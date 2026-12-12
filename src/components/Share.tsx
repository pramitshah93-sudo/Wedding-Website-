"use client";
import { useState } from "react";
import { site } from "@/content/site";

type Props = {
  label?: string;
  /** Path to share, e.g. "/schedule?day=2". Defaults to the home page. */
  path?: string;
  /** Override the message (use {url}). */
  message?: string;
  title?: string;
  className?: string;
};

/** Native share sheet where available; otherwise WhatsApp + copy link. */
export function ShareButton({ label = "Share Invitation", path = "/", message = site.shareMessage, title = "Pramit & Rupali — Written in Fate", className = "btn btn-ghost" }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const url = () => new URL(path, window.location.origin).toString();
  const text = () => message.replace("{url}", url());

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: message.replace("\n{url}", "").replace("{url}", "").trim(), url: url() });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    setOpen((o) => !o);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  }

  return (
    <span className="relative inline-flex">
      <button type="button" onClick={share} className={className} aria-expanded={open}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {label}
      </button>
      {open && (
        <span className="absolute left-1/2 top-full z-30 mt-2 flex w-60 -translate-x-1/2 flex-col rounded-2xl border border-gold/30 bg-porcelain p-2 text-left shadow-[0_12px_40px_-12px_rgba(41,44,37,0.25)]">
          <a
            className="rounded-xl px-4 py-3 text-sm font-medium text-forest hover:bg-ivory"
            href={`https://wa.me/?text=${encodeURIComponent(typeof window === "undefined" ? "" : text())}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Share on WhatsApp
          </a>
          <button type="button" onClick={copy} className="rounded-xl px-4 py-3 text-left text-sm font-medium text-forest hover:bg-ivory">
            {copied ? "Link copied ✓" : "Copy link"}
          </button>
        </span>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
    </span>
  );
}
