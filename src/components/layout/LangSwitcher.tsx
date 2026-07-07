"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

/** Instant locale switching — preserves the current path, remembered via cookie. */
export default function LangSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className={cn("flex overflow-hidden rounded-full border hairline-strong", className)}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          onClick={() => {
            track("language_switch", { from: locale, to: l });
            router.replace(pathname, { locale: l });
          }}
          aria-pressed={locale === l}
          className={cn(
            "min-h-[40px] min-w-[46px] px-3.5 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors duration-300",
            locale === l ? "bg-accent text-white" : "text-sub hover:text-body"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
