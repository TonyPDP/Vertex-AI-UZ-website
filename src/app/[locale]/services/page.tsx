import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { useTranslations, useLocale } from "next-intl";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SERVICES } from "@/data/services";
import type { Locale } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import FinalCTA from "@/components/home/FinalCTA";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "services", "/services");
}

function ServicesContent() {
  const t = useTranslations("servicesPage");
  const locale = useLocale() as Locale;

  return (
    <>
      <section className="mesh px-5 pb-16 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-4xl">
          <SectionHeading as="h1" tag={t("tag")} title={t("title")} sub={t("sub")} />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-10 sm:px-8">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.slug} delay={Math.min(i * 0.03, 0.15)}>
              <article
                id={s.slug}
                className="grid gap-6 border-b hairline py-12 md:grid-cols-[64px_1fr_auto] md:gap-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent2">
                  <Icon size={24} />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold sm:text-2xl">{s.title[locale]}</h2>
                  <p className="mt-2 max-w-2xl leading-relaxed text-sub">{s.desc[locale]}</p>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-faint">{t("benefits")}</p>
                  <ul className="mt-3 space-y-2">
                    {s.benefits.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5 text-sm text-sub">
                        <Check size={15} className="mt-0.5 shrink-0 text-accent" /> {b[locale]}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="self-center">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border hairline-strong px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent2"
                  >
                    {t("cta")} <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      <FinalCTA />
    </>
  );
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServicesContent />;
}
