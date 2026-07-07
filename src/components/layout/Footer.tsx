import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Instagram, Send, Mail, MapPin, Phone } from "lucide-react";
import { SITE, type Locale } from "@/data/site";
import { SERVICES } from "@/data/services";
import Logo from "./Logo";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const locale = useLocale() as Locale;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t hairline">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="font-display text-sm font-bold tracking-wide">
              VERTEX <span className="text-accent">AI</span> UZ
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sub">{t("blurb")}</p>
          <div className="mt-6 flex gap-3">
            <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram" data-track="telegram_footer"
               className="flex h-10 w-10 items-center justify-center rounded-full border hairline text-sub transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent2">
              <Send size={16} />
            </a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
               className="flex h-10 w-10 items-center justify-center rounded-full border hairline text-sub transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent2">
              <Instagram size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-faint">{t("nav")}</h3>
          <ul className="space-y-2.5 text-sm text-sub">
            <li><Link className="hover:text-body" href="/about">{nav("about")}</Link></li>
            <li><Link className="hover:text-body" href="/case-studies">{nav("cases")}</Link></li>
            <li><Link className="hover:text-body" href="/pricing">{nav("pricing")}</Link></li>
            <li><Link className="hover:text-body" href="/book">{nav("book")}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-faint">{t("servicesT")}</h3>
          <ul className="space-y-2.5 text-sm text-sub">
            {SERVICES.filter((s) => s.featured).map((s) => (
              <li key={s.slug}>
                <Link className="hover:text-body" href="/services">{s.title[locale]}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-faint">{t("contacts")}</h3>
          <ul className="space-y-3 text-sm text-sub">
            <li>
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} data-track="phone_call" className="flex items-center gap-2.5 transition-colors hover:text-body">
                <Phone size={14} className="text-accent" />{SITE.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5"><Mail size={14} className="text-accent" />{SITE.email}</li>
            <li className="flex items-center gap-2.5"><MapPin size={14} className="text-accent" />{SITE.city}</li>
          </ul>
        </div>
      </div>
      <div className="border-t hairline py-6 text-center text-xs text-faint">
        © {year} {SITE.name}. {t("rights")}
      </div>
    </footer>
  );
}
