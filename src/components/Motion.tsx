"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Adds `is-visible` to .reveal / .draw / .reveal-photo elements as they enter the viewport. */
export function MotionObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const scan = () => {
      document.querySelectorAll(".reveal, .draw, .reveal-photo").forEach((el) => {
        if (!seen.has(el) && !el.classList.contains("is-visible")) {
          seen.add(el);
          io.observe(el);
        }
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
  return null;
}
