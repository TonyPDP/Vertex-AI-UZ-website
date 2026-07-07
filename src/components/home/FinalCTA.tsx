import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function FinalCTA() {
  const t = useTranslations("finalCta");
  return (
    <section className="mesh border-t hairline py-28 sm:py-36">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {t("title")}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-base text-sub sm:text-lg">{t("sub")}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10">
            <Button href="/book" size="lg" track="cta_final_book">
              {t("cta")} <ArrowRight size={18} />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
