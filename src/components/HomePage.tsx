import { features } from "@/content/site";
import { Opening } from "./Opening";
import { Hero } from "./sections/Hero";
import { LiveNow } from "./sections/LiveNow";
import { Invitation } from "./sections/Invitation";
import { Countdown } from "./sections/Countdown";
import { ThreeCities } from "./sections/ThreeCities";
import { Story } from "./sections/Story";
import { Cultures } from "./sections/Cultures";
import { Families } from "./sections/Families";
import { Schedule } from "./schedule/Schedule";
import { Gallery } from "./sections/Gallery";
import { PRArchive } from "./sections/PRArchive";
import { Venues } from "./sections/Venues";
import { Stay } from "./sections/Stay";
import { FAQ, Coordination } from "./sections/Guide";
import { Closing } from "./sections/Closing";
import { HideAfterWedding } from "./HideAfterWedding";

/** The full invitation, in order. Used by "/" and the protected "/review". */
export function HomePage({ withOpening = true }: { withOpening?: boolean }) {
  return (
    <>
      {withOpening && features.openingInvitation && <Opening />}
      <LiveNow />
      <Hero />
      <Invitation />
      <Countdown />
      <ThreeCities />
      <Story />
      <Cultures />
      <Families />
      <section id="celebrations" aria-labelledby="celebrations-title" className="relative px-5 py-24 md:px-8 md:py-32">
        <Schedule />
      </section>
      <Gallery />
      <PRArchive />
      <Venues />
      <HideAfterWedding>
        <Stay />
      </HideAfterWedding>
      <FAQ />
      <HideAfterWedding>
        <Coordination />
      </HideAfterWedding>
      <Closing />
    </>
  );
}
