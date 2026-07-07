import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { useTranslations } from "next-intl";
import { Compass, Eye, Gem } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";
import FinalCTA from "@/components/home/FinalCTA";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "about", "/about");
}

function AboutContent() {
  const t = useTranslations("about");
  const values = t.raw("values.list") as { t: string; d: string }[];
  const timeline = t.raw("timeline.items") as { t: string; d: string }[];

  return (
    <>
      <section className="mesh px-5 pb-20 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-4xl">
          <SectionHeading as="h1" tag={t("tag")} title={t("title")} />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-sub">{t("story")}</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <GlassCard className="h-full">
              <Compass size={22} className="mb-4 text-accent2" />
              <h2 className="font-display text-xl font-bold">{t("mission.t")}</h2>
              <p className="mt-2.5 leading-relaxed text-sub">{t("mission.d")}</p>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.08}>
            <GlassCard className="h-full">
              <Eye size={22} className="mb-4 text-accent2" />
              <h2 className="font-display text-xl font-bold">{t("vision.t")}</h2>
              <p className="mt-2.5 leading-relaxed text-sub">{t("vision.d")}</p>
            </GlassCard>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal>
            <h2 className="mb-8 flex items-center gap-3 font-display text-2xl font-bold">
              <Gem size={20} className="text-accent2" /> {t("values.t")}
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.06}>
                <GlassCard className="h-full">
                  <h3 className="font-display text-base font-bold">{v.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sub">{v.d}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y hairline bg-card/40 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <div
              className="relative flex aspect-[4/5] items-end rounded-2xl border hairline p-6"
              style={{ background: "linear-gradient(160deg, rgba(59,130,246,.18), transparent 55%), #17171b" }}
              role="img"
              aria-label="Founder portrait placeholder"
            >
              <span className="text-xs uppercase tracking-[0.16em] text-sub">[ Founder photo — 4:5 ]</span>
            </div>
          </Reveal>
          <div>
            <SectionHeading tag={t("team.tag")} title={t("team.title")} />
            <Reveal delay={0.15}>
              <p className="mt-6 font-display text-lg font-bold">Tony Ismoilov</p>
              <p className="text-sm text-accent2">{t("team.founderRole")}</p>
              <p className="mt-3 max-w-md leading-relaxed text-sub">{t("team.founderBio")}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="mb-10 text-xs font-semibold uppercase tracking-[0.2em] text-accent2">{t("timeline.tag")}</p>
        </Reveal>
        <ol className="border-l hairline-strong pl-8">
          {timeline.map((item, i) => (
            <Reveal key={item.t} delay={i * 0.08}>
              <li className="relative pb-10 last:pb-0">
                <span aria-hidden="true" className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg" />
                <h3 className="font-display text-lg font-bold">{item.t}</h3>
                <p className="mt-1 text-sm text-sub">{item.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <FinalCTA />
    </>
  );
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AboutContent />;
}
