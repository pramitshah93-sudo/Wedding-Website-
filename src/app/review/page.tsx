import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage";
import { ReviewDock } from "@/components/ReviewDock";
import { features } from "@/content/site";

export const metadata: Metadata = { title: "Family Review", robots: { index: false, follow: false } };

/** The real invitation plus a feedback button. Protected by REVIEW_PASSWORD in src/proxy.ts. */
export default function ReviewPage() {
  if (!features.familyReview) notFound();
  return (
    <>
      <div className="no-print bg-blush px-5 pb-2 pt-[4.6rem] text-center text-sm text-forest md:pt-[5.1rem]">
        Family preview — tap <strong>Leave feedback</strong> any time to suggest a change.
      </div>
      <HomePage withOpening={false} />
      <ReviewDock />
    </>
  );
}
