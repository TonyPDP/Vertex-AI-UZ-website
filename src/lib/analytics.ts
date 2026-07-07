/**
 * ITEM 5 — Lightweight, vendor-agnostic analytics.
 * Events are forwarded to whichever provider is present:
 * Plausible (recommended, cookieless), GA4 gtag, or a GTM dataLayer.
 * Enable Plausible by setting NEXT_PUBLIC_PLAUSIBLE_DOMAIN.
 */
type Props = Record<string, string | number | boolean | undefined>;

export function track(event: string, props?: Props) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    plausible?: (e: string, o?: { props?: Props }) => void;
    gtag?: (c: string, e: string, p?: Props) => void;
    dataLayer?: Record<string, unknown>[];
  };
  w.plausible?.(event, { props });
  w.gtag?.("event", event, props);
  w.dataLayer?.push({ event, ...props });
  if (process.env.NODE_ENV === "development") console.debug("[track]", event, props ?? "");
}
