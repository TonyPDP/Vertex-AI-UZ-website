"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/analytics";

/**
 * ITEM 5 — One client component handles all site-wide measurement:
 * - pageviews on route change (locale is part of the path → language usage visible)
 * - scroll depth (25/50/75/100, fired once per page)
 * - delegated clicks on any element with a data-track attribute
 * Zero per-component wiring; CTAs just declare data-track="event_name".
 */
export default function Analytics() {
  const pathname = usePathname();
  const fired = useRef<Set<number>>(new Set());

  // pageview + reset scroll-depth marks per path
  useEffect(() => {
    fired.current = new Set();
    track("pageview", { path: pathname });
  }, [pathname]);

  // scroll depth
  useEffect(() => {
    let raf: number | null = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        if (max <= 0) return;
        const pct = (h.scrollTop / max) * 100;
        for (const mark of [25, 50, 75, 100]) {
          if (pct >= mark && !fired.current.has(mark)) {
            fired.current.add(mark);
            track("scroll_depth", { depth: mark, path: pathname });
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  // delegated CTA clicks
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (el?.dataset.track) track(el.dataset.track, { path: pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return null;
}
