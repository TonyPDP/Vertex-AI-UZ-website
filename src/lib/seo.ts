import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SITE } from "@/data/site";

/**
 * ITEM 8 — Per-page metadata builder: correct canonical + hreflang for every
 * path (previously subpages inherited the home canonical), OG + Twitter cards
 * with the shared preview image, localized titles/descriptions.
 */
export async function pageMetadata(locale: string, ns: string, path: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `meta.${ns}` });
  const canonical = locale === "uz" ? path || "/" : `/${locale}${path}`;
  const og = { url: "/og-cover.jpg", width: 1200, height: 630, alt: SITE.name };
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical,
      languages: {
        uz: path || "/",
        en: `/en${path}`,
        ru: `/ru${path}`,
        "x-default": path || "/",
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: canonical,
      siteName: SITE.name,
      type: "website",
      images: [og],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/og-cover.jpg"],
    },
  };
}
