"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home", icon: "M4 11.5 12 5l8 6.5V20h-5v-5H9v5H4z" },
  { href: "/schedule", label: "Schedule", icon: "M5 6h14v14H5zM5 10h14M9 4v4M15 4v4" },
  { href: "/guide#venues", label: "Venues", icon: "M12 21s-6-5.6-6-10.5A6 6 0 0 1 18 10.5C18 15.4 12 21 12 21zM12 12.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
  { href: "/guide", label: "Guest Guide", icon: "M6 4h9l3 3v13H6zM9 10h6M9 13.5h6M9 17h4" },
];

/** Persistent quick access on phones — schedule & venues are always one tap away. */
export function MobileDock() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Quick access"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-porcelain/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {items.map((it) => {
          const active = it.href === "/" ? pathname === "/" : pathname.startsWith(it.href.split("#")[0]) && it.href !== "/guide#venues";
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                className={`flex min-h-[60px] flex-col items-center justify-center gap-1 text-[0.7rem] font-semibold tracking-wide ${
                  active ? "text-rose-ink" : "text-forest"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                  <path d={it.icon} />
                </svg>
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
