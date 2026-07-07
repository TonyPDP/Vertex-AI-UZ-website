import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { useTranslations, useLocale } from "next-intl";
import { CASE_STUDIES } from "@/data/caseStudies";
import type { Locale } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";
import Testimonials from "@/components/home/Testimonials";
import FinalCTA from "@/components/home/FinalCTA";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "cases", "/case-studies");
}

function CasesContent() {
  const t = useTranslations("cases");
  const locale = useLocale() as Locale;

  return (
    <>
      <section className="mesh px-5 pb-16 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-4xl">
          <SectionHeading as="h1" tag={t("tag")} title={t("title")} sub={t("sub")} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className={`grid gap-6 ${CASE_STUDIES.length >= 3 ? "lg:grid-cols-3" : CASE_STUDIES.length === 2 ? "lg:grid-cols-2" : "mx-auto max-w-xl"}`}>
          {CASE_STUDIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <GlassCard className="flex h-full flex-col">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-faint">{c.industry[locale]}</p>
                <p className="mt-4 font-display text-5xl font-bold tracking-tight text-accent">{c.metric}</p>
                <p className="mt-1 text-sm text-sub">{c.metricLabel[locale]}</p>

                <div className="mt-6 flex items-center gap-3 rounded-xl border hairline p-4">
                  <div className="flex-1 text-center">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-faint">{t("before")}</p>
                    <p className="mt-1 font-display text-xl font-bold text-sub">{c.before}</p>
                  </div>
                  <span aria-hidden="true" className="text-accent">→</span>
                  <div className="flex-1 text-center">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-faint">{t("after")}</p>
                    <p className="mt-1 font-display text-xl font-bold text-accent2">{c.after}</p>
                  </div>
                </div>

                <div className="mt-6 flex-1 space-y-4 border-t hairline pt-6 text-sm leading-relaxed">
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-faint">{t("challenge")}</p>
                    <p className="text-sub">{c.challenge[locale]}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-faint">{t("solution")}</p>
                    <p className="text-sub">{c.solution[locale]}</p>
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-faint">{t("results")}</p>
                    <ul className="space-y-1.5">
                      {c.results.map((r, ri) => (
                        <li key={ri} className="flex items-start gap-2 text-sub">
                          <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {r[locale]}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials />
      <FinalCTA />
    </>
  );
}

export default async function CasesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CasesContent />;
}
