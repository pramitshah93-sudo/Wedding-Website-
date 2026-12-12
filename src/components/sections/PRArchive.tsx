import Image from "next/image";
import { site } from "@/content/site";
import { archiveSection, instagramPosts } from "@/content/instagram";
import { photoById } from "@/content/photos";

export function PRArchive() {
  return (
    <section id="archive" aria-labelledby="archive-title" className="forest relative overflow-hidden px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
        <div className="text-center lg:text-left">
          <p className="reveal eyebrow eyebrow-light">On Instagram · {site.instagram.handle}</p>
          <h2 id="archive-title" className="reveal font-display mt-5 text-[3rem] italic leading-none md:text-7xl">
            {archiveSection.title}
          </h2>
          <p className="reveal font-display mt-5 text-2xl text-[#f0dcb4] md:text-[1.75rem]">{archiveSection.subtitle}</p>
          <div className="reveal mt-6 space-y-3 text-lg text-ivory/85 lg:max-w-lg">
            {archiveSection.copy.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="reveal mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-light w-full sm:w-auto">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="3.8" />
                <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
              </svg>
              Follow The PR Archive
            </a>
            <span className="text-sm tracking-[0.22em] text-[#e2c896]">{site.hashtag}</span>
          </div>
        </div>

        <div className="reveal mx-auto hidden w-full max-w-[19rem] lg:block">
          <div className="rounded-[1.5rem] bg-porcelain p-6 text-center text-forest shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
            <Image src="/brand/instagram-qr.svg" alt={`QR code that opens ${site.instagram.url}`} width={232} height={232} className="mx-auto h-auto w-full max-w-[14.5rem]" unoptimized />
            <p className="mt-4 text-[0.95rem] font-semibold tracking-[0.06em]">{site.instagram.handle}</p>
            <p className="mt-1 text-xs text-muted">Scan with your phone camera</p>
          </div>
        </div>
        <details className="mx-auto w-full max-w-[19rem] text-center lg:hidden">
          <summary className="min-h-11 text-sm font-semibold uppercase tracking-[0.2em] text-[#e2c896] underline-offset-4 hover:underline">Show QR code</summary>
          <div className="mt-5">
          <div className="rounded-[1.5rem] bg-porcelain p-6 text-center text-forest shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
            <Image src="/brand/instagram-qr.svg" alt={`QR code that opens ${site.instagram.url}`} width={232} height={232} className="mx-auto h-auto w-full max-w-[14.5rem]" unoptimized />
            <p className="mt-4 text-[0.95rem] font-semibold tracking-[0.06em]">{site.instagram.handle}</p>
            <p className="mt-1 text-xs text-muted">Scan with your phone camera</p>
          </div>
          </div>
        </details>
      </div>

      {instagramPosts.length > 0 && (
        <ul className="no-scrollbar mx-auto mt-16 flex max-w-6xl snap-x gap-4 overflow-x-auto pb-2" aria-label="Selected posts from The PR Archive">
          {instagramPosts.map((post) => {
            const p = photoById(post.photo);
            if (!p) return null;
            return (
              <li key={post.url} className="w-44 shrink-0 snap-start md:w-56">
                <a href={post.url} target="_blank" rel="noopener noreferrer" className="block">
                  <div className="relative aspect-square overflow-hidden rounded-[2px] ring-1 ring-[#e2c896]/30">
                    <Image src={p.src} alt={p.alt} fill sizes="14rem" quality={70} className="object-cover" style={{ objectPosition: p.focal }} />
                  </div>
                  {post.caption && <p className="mt-2 text-sm text-ivory/80">{post.caption}</p>}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
