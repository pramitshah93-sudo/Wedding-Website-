import Link from "next/link";
import { site } from "@/content/site";
import { heroPhotoId } from "@/content/photos";
import { Photo } from "../Photo";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-20 md:pt-24">
      {/* soft blush light behind the photograph */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-40 h-[30rem] w-[30rem] rounded-full bg-blush/50 blur-3xl lg:top-10 lg:h-[46rem] lg:w-[46rem] lg:bg-blush/60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-5 pb-16 md:px-8 lg:min-h-[calc(100dvh-1rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20">
        <div className="order-1 text-center lg:text-left">
          {/* eslint-disable-next-line @next/next/no-img-element -- same small file as the opening */}
          <img
            src="/brand/logo-360.webp"
            alt="Official wedding monogram of Pramit and Rupali with #WrittenInFate"
            width={112}
            height={112}
            className="rise mx-auto h-20 w-20 md:h-28 md:w-28 lg:mx-0 lg:-ml-2"
          />
          <p className="rise eyebrow mt-4 lg:mt-5" style={{ ["--d" as string]: "0.1s" }}>
            The Wedding Celebration of
          </p>
          <h1 id="hero-title" className="rise font-display mt-4 text-[3.6rem] leading-[0.95] text-forest sm:text-7xl lg:text-[6.6rem]" style={{ ["--d" as string]: "0.2s" }}>
            <span className="block">Pramit</span>
            <span className="block sm:pl-16 lg:pl-28">
              <span className="mr-3 italic text-gold-ink">&amp;</span>Rupali
            </span>
          </h1>
          <p className="rise font-display mt-6 text-2xl italic text-muted md:text-[1.7rem]" style={{ ["--d" as string]: "0.35s" }}>
            {site.lines.brand}
          </p>
          <div className="rise mt-6 flex items-center justify-center gap-4 lg:mt-7 lg:justify-start" style={{ ["--d" as string]: "0.45s" }}>
            <span className="hidden h-px w-10 bg-gold sm:block" aria-hidden="true" />
            <p className="text-[0.95rem] font-medium tracking-[0.12em] text-forest">
              <span className="block whitespace-nowrap sm:inline">{site.dates.short}</span>
              <span className="mx-2 hidden text-gold sm:inline" aria-hidden="true">·</span>
              <span className="block whitespace-nowrap text-muted sm:inline sm:text-forest">{site.region}</span>
            </p>
            <span className="hidden h-px w-10 bg-gold sm:block lg:hidden" aria-hidden="true" />
          </div>
          <div className="rise mt-9 hidden flex-wrap gap-3 lg:flex" style={{ ["--d" as string]: "0.55s" }}>
            <Link href="#invitation" className="btn btn-primary">Explore Our Celebration</Link>
            <Link href="/schedule" className="btn btn-ghost">View Wedding Schedule</Link>
          </div>
        </div>

        <div className="order-2 mx-auto w-full max-w-[19rem] sm:max-w-[24rem] lg:max-w-[30rem]">
          <div className="rise relative" style={{ ["--d" as string]: "0.3s" }}>
            <span className="arch-outline" aria-hidden="true" />
            <div className="arch relative aspect-[3/4] w-full shadow-[0_30px_60px_-30px_rgba(41,44,37,0.45)]">
              <Photo id={heroPhotoId} sizes="(min-width:1024px) 30rem, 90vw" className="absolute inset-0" preload />
            </div>
            <p className="font-display absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-ivory px-5 text-lg italic text-rose-ink">
              {site.hashtag}
            </p>
          </div>
        </div>

        <div className="order-3 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:hidden">
          <Link href="#invitation" className="btn btn-primary w-full sm:w-auto">Explore Our Celebration</Link>
          <Link href="/schedule" className="btn btn-ghost w-full sm:w-auto">View Wedding Schedule</Link>
        </div>
      </div>

      <a href="#invitation" className="no-print absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-muted lg:flex">
        Discover
        <span className="block h-10 w-px origin-top animate-pulse bg-gold" aria-hidden="true" />
      </a>
    </section>
  );
}
