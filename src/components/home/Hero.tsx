"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  const t = useTranslations("hero");
  const reduced = useReducedMotion();

  /* ITEM 6 — LCP: the H1 is NOT animated (paints immediately).
     Supporting elements use short transform-led entrances only. */
  const item = (i: number) => ({
    initial: reduced ? false : ({ opacity: 0, y: 20 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.2, 0.65, 0.2, 1] as const, delay: 0.05 + i * 0.07 },
  });

  return (
    <section className="mesh relative flex min-h-[100svh] items-center overflow-hidden pt-16">
      {/* floating particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="animate-floaty absolute h-1.5 w-1.5 rounded-full bg-accent/60"
            style={{
              left: `${12 + i * 15}%`,
              top: `${18 + (i % 3) * 24}%`,
              animationDelay: `${i * 0.9}s`,
              filter: "blur(0.5px)",
            }}
          />
        ))}
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8">
        <motion.p
          {...item(0)}
          className="mb-6 inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-xs font-medium tracking-wide text-sub"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
          {t("badge")}
        </motion.p>

        {/* LCP element — static, visible on first paint */}
        <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="block">{t("title1")}</span>
          <span className="text-gradient block">{t("title2")}</span>
        </h1>

        <motion.p {...item(1)} className="mt-7 max-w-xl text-base leading-relaxed text-sub sm:text-lg">
          {t("sub")}
        </motion.p>

        <motion.div {...item(2)} className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/book" size="lg" track="cta_hero_book">
            {t("cta1")} <ArrowRight size={18} />
          </Button>
          <Button href="/case-studies" variant="ghost" size="lg" track="cta_hero_cases">
            {t("cta2")}
          </Button>
        </motion.div>
      </div>

      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </section>
  );
}
