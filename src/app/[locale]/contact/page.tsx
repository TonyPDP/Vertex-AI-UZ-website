import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { useTranslations } from "next-intl";
import { Mail, MapPin, Clock, Send, Instagram, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "contact", "/contact");
}

function ContactContent() {
  const t = useTranslations("contact");

  return (
    <section className="mesh px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading as="h1" tag={t("tag")} title={t("title")} sub={t("sub")} />
          <Reveal delay={0.2}>
            <div className="mt-10 space-y-4 text-sm text-sub">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} data-track="phone_call" className="flex items-center gap-3 transition-colors hover:text-body">
                <Phone size={16} className="text-accent" /> {SITE.phone}
              </a>
              <p className="flex items-center gap-3"><Mail size={16} className="text-accent" /> {SITE.email}</p>
              <p className="flex items-center gap-3"><MapPin size={16} className="text-accent" /> {t("info.location")}</p>
              <p className="flex items-center gap-3"><Clock size={16} className="text-accent" /> {t("info.hours")}</p>
            </div>
            <div className="mt-8 flex gap-3">
              <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram"
                 data-track="telegram_contact" className="flex h-11 w-11 items-center justify-center rounded-full border hairline text-sub transition-colors hover:border-accent hover:text-accent2">
                <Send size={17} />
              </a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                 className="flex h-11 w-11 items-center justify-center rounded-full border hairline text-sub transition-colors hover:border-accent hover:text-accent2">
                <Instagram size={17} />
              </a>
            </div>
            <Link href="/book" className="mt-8 inline-block text-sm font-medium text-accent2 underline-offset-4 hover:underline">
              {t("bookInstead")} →
            </Link>
            <div
              className="mt-10 flex h-44 items-center justify-center rounded-2xl border hairline bg-card text-xs uppercase tracking-[0.16em] text-faint"
              role="img"
              aria-label="Map placeholder"
            >
              [ Google Maps embed ]
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ContactContent />;
}
