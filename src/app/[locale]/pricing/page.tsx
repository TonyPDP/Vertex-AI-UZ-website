import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { useTranslations, useLocale } from "next-intl";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PLANS } from "@/data/pricing";
import type { Locale } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "pricing", "/pricing");
}

function PricingContent() {
  const t = useTranslations("pricing");
  const locale = useLocale() as Locale;

  return (
    <>
      <section className="mesh px-5 pb-16 pt-36 text-center sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-3xl">
          <SectionHeading as="h1" tag={t("tag")} title={t("title")} sub={t("sub")} center />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <div
                className={cn(
                  "glass relative flex h-full flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5",
                  p.popular
                    ? "border-accent/60 shadow-[0_0_60px_rgba(59,130,246,0.18)]"
                    : "hover:border-accent/30"
                )}
              >
                {p.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-white">
                    {t("popular")}
                  </span>
                )}
                <h2 className="font-display text-xl font-bold">{p.name[locale]}</h2>
                <p className="mt-1.5 text-sm text-sub">{p.tagline[locale]}</p>
                <p className="mt-6">
                  <span className="text-xs text-faint">{t("from")} </span>
                  <span className="font-display text-4xl font-bold tracking-tight">{p.price}</span>
                  <span className="text-sm text-sub">{t("month")}</span>
                </p>
                <ul className="mt-7 flex-1 space-y-3 border-t hairline pt-7">
                  {p.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2.5 text-sm text-sub">
                      <Check size={15} className="mt-0.5 shrink-0 text-accent" /> {f[locale]}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/book"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300",
                    p.popular
                      ? "bg-accent text-white hover:bg-accent2"
                      : "border hairline-strong hover:border-accent hover:text-accent2"
                  )}
                >
                  {t("cta")}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="mt-10 text-center text-sm text-faint">{t("note")}</p>
          <p className="mt-2 text-center text-sm text-sub">{t("custom")}</p>
        </Reveal>
      </section>

      <FAQ />
      <FinalCTA />
    </>
  );
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PricingContent />;
}
