import { useTranslations } from "next-intl";

import { CLIENT_MARKS } from "@/data/clients";

/** Renders only real client names (data/clients.ts). Hidden while the list is empty. */
export default function LogoMarquee() {
  const t = useTranslations("trusted");
  if (CLIENT_MARKS.length === 0) return null;
  return (
    <section className="border-y hairline py-10">
      <p className="mb-7 text-center text-xs font-medium uppercase tracking-[0.22em] text-faint">{t("label")}</p>
      <div className="relative overflow-hidden" aria-hidden="true">
        <div className="animate-marquee flex w-max gap-16 pr-16">
          {[...CLIENT_MARKS, ...CLIENT_MARKS].map((m, i) => (
            <span key={i} className="whitespace-nowrap font-display text-lg font-bold tracking-wider text-faint/70">
              {m}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
      </div>
    </section>
  );
}
