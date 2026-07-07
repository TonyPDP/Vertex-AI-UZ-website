"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";
import { SITE } from "@/data/site";

/** Floating Telegram booking button — appears after the hero. */
export default function FloatingCTA() {
  const t = useTranslations("floating");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={SITE.telegram}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          data-track="telegram_floating"
          className="fixed bottom-5 right-5 z-[80] flex items-center gap-2.5 rounded-full bg-accent px-5 py-3.5 text-sm font-medium text-white shadow-[0_8px_32px_rgba(59,130,246,0.45)] transition-transform hover:-translate-y-0.5 sm:bottom-8 sm:right-8"
        >
          <Send size={16} />
          {t("book")}
        </motion.a>
      )}
    </AnimatePresence>
  );
}
