import Link from "next/link";
import { site } from "@/content/site";
import { PatolaBand } from "./Ornaments";

export function Footer() {
  return (
    <footer className="forest relative pb-28 pt-14 lg:pb-14">
      <PatolaBand light className="absolute inset-x-0 top-0 opacity-70" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-3xl italic">{site.couple.displayName}</p>
          <p className="mt-1 text-sm text-ivory/75">
            {site.dates.short} · {site.region}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ivory/85">
          <Link href="/schedule" className="link-quiet">Schedule</Link>
          <Link href="/guide#venues" className="link-quiet">Venues</Link>
          <Link href="/guide" className="link-quiet">Guest Guide</Link>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link-quiet">
            {site.instagram.handle}
          </a>
        </nav>
        <p className="text-sm tracking-[0.2em] text-[#e2c896]">{site.hashtag}</p>
      </div>
    </footer>
  );
}
