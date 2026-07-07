import { useTranslations } from "next-intl";
import { Target, Zap, TrendingUp, FileBarChart } from "lucide-react";
import { STATS } from "@/data/stats";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";

const ICONS = [Target, Zap, TrendingUp, FileBarChart];

export default function WhyUs() {
  const t = useTranslations("why");
  const s = useTranslations("stats");
  const cards = t.raw("cards") as { t: string; d: string }[];

  return (
    <section className="border-y hairline bg-card/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading tag={t("tag")} title={t("title")} center />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={c.t} delay={i * 0.07}>
                <GlassCard className="h-full">
                  <Icon size={22} className="mb-4 text-accent2" />
                  <h3 className="font-display text-base font-bold">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sub">{c.d}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-16 grid gap-10 rounded-3xl border hairline bg-bg px-8 py-12 text-center sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((st, i) => (
            <Reveal key={st.key} delay={i * 0.08}>
              <Counter value={st.value} decimals={st.decimals} suffix={st.suffix} />
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-faint">{s(st.key)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
