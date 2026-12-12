"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#story", label: "Our Story" },
  { href: "/#celebrations", label: "Celebrations" },
  { href: "/#families", label: "Our Families" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/guide", label: "Guest Guide" },
];

const moreLinks = [
  { href: "/schedule", label: "Schedule at a Glance" },
  { href: "/guide#venues", label: "Venues & Directions" },
  { href: "/guide#stay", label: "Accommodation" },
  { href: "/guide#coordination", label: "RSVP & Coordination" },
  { href: "/#archive", label: "The PR Archive" },
];

export function Header({ banner }: { banner?: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled || open ? "bg-ivory/92 shadow-[0_1px_0_rgba(172,137,82,0.25)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      {banner}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[4.5rem] md:px-8">
        <Link href="/" className="font-display text-[1.45rem] italic leading-none text-forest" aria-label="Pramit and Rupali — home">
          Pramit <span className="text-gold-ink not-italic">&amp;</span> Rupali
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-ink/80 transition-colors hover:text-rose-ink">
              {l.label}
            </Link>
          ))}
          <Link href="/schedule" className="btn btn-primary !min-h-10 !px-5 !py-2 !text-[0.72rem]">
            Schedule
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 items-center gap-2 px-2 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-forest lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span className={`absolute left-0 h-px w-5 bg-forest transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-5 bg-forest transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gold/25 bg-ivory px-6 pb-28 pt-6 lg:hidden">
          <nav aria-label="Menu">
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-display block py-2.5 text-[2rem] leading-tight text-forest">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="my-6 h-px bg-gold/30" />
            <ul className="space-y-1">
              {moreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-2.5 text-base font-medium text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
