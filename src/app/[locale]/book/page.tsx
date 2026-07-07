import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { useTranslations } from "next-intl";
import { CheckCircle2, Send } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "book", "/book");
}

function BookContent() {
  const t = useTranslations("book");
  const points = t.raw("points") as string[];

  return (
    <section className="mesh flex min-h-[100svh] items-center px-5 pt-16 sm:px-8">
      <div className="mx-auto w-full max-w-2xl py-24 text-center">
        <SectionHeading as="h1" tag={t("tag")} title={t("title")} sub={t("sub")} center />
        <Reveal delay={0.2}>
          <ul className="mx-auto mt-10 max-w-md space-y-4 text-left">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sub">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" /> {p}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-12">
            <a
              href={SITE.telegram}
              target="_blank"
              rel="noopener noreferrer"
              data-track="telegram_book_page"
              className="inline-flex items-center gap-2.5 rounded-full bg-accent px-9 py-4.5 font-medium text-white shadow-[0_0_40px_rgba(59,130,246,0.4)] transition-all hover:-translate-y-0.5 hover:bg-accent2"
            >
              <Send size={18} /> {t("cta")}
            </a>
            <p className="mt-5 text-sm text-faint">
              <Link href="/contact" className="underline-offset-4 hover:text-sub hover:underline">
                {t("or")}
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default async function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <BookContent />;
}
