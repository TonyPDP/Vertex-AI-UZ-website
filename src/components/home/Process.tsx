import { useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Process() {
  const t = useTranslations("process");
  const steps = t.raw("steps") as { t: string; d: string }[];

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading tag={t("tag")} title={t("title")} center />
      <ol className="mx-auto mt-16 max-w-3xl">
        {steps.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.08}>
            <li className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8">
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute left-[23px] top-14 h-[calc(100%-3.5rem)] w-px bg-gradient-to-b from-accent/50 to-transparent sm:left-[27px]" />
              )}
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 font-display text-sm font-bold text-accent2 sm:h-14 sm:w-14">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1.5 sm:pt-3">
                <h3 className="font-display text-lg font-bold sm:text-xl">{s.t}</h3>
                <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-sub">{s.d}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
