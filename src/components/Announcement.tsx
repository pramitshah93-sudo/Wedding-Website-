import Link from "next/link";
import { announcement } from "@/content/announcements";

export function Announcement() {
  if (!announcement.active || !announcement.message.trim()) return null;
  const body = (
    <span>
      <span className="eyebrow eyebrow-light mr-3 !tracking-[0.2em]">Update</span>
      {announcement.message}
    </span>
  );
  return (
    <div role="status" className="no-print relative z-50 bg-forest px-5 py-2.5 text-center text-sm text-ivory">
      {announcement.link ? (
        <Link href={announcement.link} className="link-quiet">
          {body}
        </Link>
      ) : (
        body
      )}
    </div>
  );
}
