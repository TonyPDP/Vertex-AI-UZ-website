"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import type { Locale } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  const t = useTranslations("testimonials");
  const locale = useLocale() as Locale;
  const [i, setI] = useState(0);
  const n = TESTIMONIALS.length;
  if (n === 0) return null;
  const cur = TESTIMONIALS[i];

  return (
    <section className="border-y hairline bg-card/40 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <SectionHeading tag={t("tag")} title={t("title")} center />
        <div className="relative mt-14 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <Quote size={28} className="mx-auto mb-6 text-accent" aria-hidden="true" />
              <p className="text-lg leading-relaxed sm:text-xl">{cur.quote[locale]}</p>
              <footer className="mt-7 text-sm text-sub">
                <span className="font-semibold text-body">{cur.author[locale]}</span> · {cur.role[locale]}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => setI((i - 1 + n) % n)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border hairline text-sub transition-colors hover:border-accent hover:text-accent2"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2" aria-hidden="true">
            {TESTIMONIALS.map((_, d) => (
              <span key={d} className={`h-1.5 rounded-full transition-all duration-300 ${d === i ? "w-6 bg-accent" : "w-1.5 bg-faint/50"}`} />
            ))}
          </div>
          <button
            onClick={() => setI((i + 1) % n)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border hairline text-sub transition-colors hover:border-accent hover:text-accent2"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
