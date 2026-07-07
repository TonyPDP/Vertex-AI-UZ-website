import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import type { Locale } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";

export default function ServicesGrid() {
  const t = useTranslations("services");
  const locale = useLocale() as Locale;
  const featured = SERVICES.filter((s) => s.featured);

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading tag={t("tag")} title={t("title")} sub={t("sub")} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.slug} delay={i * 0.06}>
              <GlassCard className="group flex h-full flex-col">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent2 transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg font-bold">{s.title[locale]}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-sub">{s.desc[locale]}</p>
                <Link
                  href="/services"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent2 transition-colors hover:text-body"
                >
                  {t("more")} <ArrowUpRight size={15} />
                </Link>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
      <Reveal delay={0.2} className="mt-10 text-center">
        <Link href="/services" className="text-sm font-medium text-sub underline-offset-4 hover:text-body hover:underline">
          {t("all")} →
        </Link>
      </Reveal>
    </section>
  );
}
