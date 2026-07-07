import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CASE_STUDIES } from "@/data/caseStudies";
import type { Locale } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";

export default function CaseStudyCards() {
  const t = useTranslations("cases");
  const locale = useLocale() as Locale;

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading tag={t("tag")} title={t("title")} sub={t("sub")} />
      <div className={`mt-14 grid gap-5 ${CASE_STUDIES.length >= 3 ? "lg:grid-cols-3" : CASE_STUDIES.length === 2 ? "lg:grid-cols-2" : "mx-auto max-w-xl"}`}>
        {CASE_STUDIES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.08}>
            <GlassCard className="flex h-full flex-col">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-faint">{c.industry[locale]}</p>
              <p className="mt-4 font-display text-5xl font-bold tracking-tight text-accent">{c.metric}</p>
              <p className="mt-1 text-sm text-sub">{c.metricLabel[locale]}</p>
              <div className="mt-6 space-y-4 border-t hairline pt-6 text-sm leading-relaxed">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-faint">{t("challenge")}</p>
                  <p className="text-sub">{c.challenge[locale]}</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-faint">{t("solution")}</p>
                  <p className="text-sub">{c.solution[locale]}</p>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2} className="mt-10 text-center">
        <Link href="/case-studies" className="text-sm font-medium text-sub underline-offset-4 hover:text-body hover:underline">
          {t("all")} →
        </Link>
      </Reveal>
    </section>
  );
}
