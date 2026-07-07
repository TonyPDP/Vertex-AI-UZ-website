"use client";

import { useState, type FormEvent } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { track } from "@/lib/analytics";
import { SITE, type Locale } from "@/data/site";

type Errors = Partial<Record<"name" | "phone" | "email" | "message", string>>;

const BUDGETS = ["< $500", "$500 – $1,000", "$1,000 – $2,500", "$2,500+"];

export default function ContactForm() {
  const t = useTranslations("contact.form");
  const locale = useLocale() as Locale;
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // honeypot — bots fill it, humans never see it
    if (data.website) return;

    const errs: Errors = {};
    if (!data.name?.trim()) errs.name = t("required");
    if (!data.phone?.trim()) errs.phone = t("required");
    else if (!/^[+\d][\d\s\-()]{6,}$/.test(data.phone.trim())) errs.phone = t("invalidPhone");
    // ITEM 4 — email optional (validated only if provided): fewer required fields = higher completion,
    // and many Uzbek SMB owners are phone/Telegram-first.
    if (data.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errs.email = t("invalidEmail");
    if (!data.message?.trim()) errs.message = t("required");
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      track("form_submit", { service: data.service || "none", budget: data.budget || "none" });
      setState("success");
      form.reset();
    } catch {
      setState("error");
    }
  }

  const input =
    "w-full rounded-xl border hairline bg-card px-4 py-3.5 text-sm text-body placeholder:text-faint outline-none transition-colors focus:border-accent";
  const label = "mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-sub";
  const err = "mt-1.5 text-xs text-red-400";

  if (state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass flex flex-col items-center gap-4 rounded-2xl px-8 py-16 text-center"
        role="status"
      >
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.15 }}>
          <CheckCircle2 size={52} className="text-accent" />
        </motion.div>
        <p className="max-w-sm text-lg font-medium">{t("success")}</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SITE.telegram}
            target="_blank"
            rel="noopener noreferrer"
            data-track="telegram_after_form"
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent2"
          >
            Telegram →
          </a>
          <button onClick={() => setState("idle")} className="text-sm text-sub underline-offset-4 hover:text-body hover:underline">
            ↺
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="glass rounded-2xl p-6 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label htmlFor="cf-name" className={label}>{t("name")} *</label>
          <input id="cf-name" name="name" className={input} autoComplete="name" required aria-required="true" aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} />
          {errors.name && <p id="cf-name-err" className={err}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-company" className={label}>{t("company")}</label>
          <input id="cf-company" name="company" className={input} autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>{t("phone")} *</label>
          <input id="cf-phone" name="phone" type="tel" inputMode="tel" className={input} autoComplete="tel" placeholder="+998" required aria-required="true" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "cf-phone-err" : undefined} />
          {errors.phone && <p id="cf-phone-err" className={err}>{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>{t("email")}</label>
          <input id="cf-email" name="email" type="email" className={input} autoComplete="email" />
          {errors.email && <p className={err}>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="cf-service" className={label}>{t("service")}</label>
          <select id="cf-service" name="service" className={input} defaultValue="">
            <option value="" disabled>{t("servicePlaceholder")}</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>{s.title[locale]}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cf-budget" className={label}>{t("budget")}</label>
          <select id="cf-budget" name="budget" className={input} defaultValue="">
            <option value="" disabled>{t("budgetPlaceholder")}</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="cf-message" className={label}>{t("message")} *</label>
        <textarea id="cf-message" name="message" rows={5} className={input} required aria-required="true" aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-message-err" : undefined} />
        {errors.message && <p id="cf-message-err" className={err}>{errors.message}</p>}
      </div>

      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <AnimatePresence>
        {state === "error" && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 text-sm text-red-400" role="alert">
            {t("error")}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 font-medium text-white transition-all hover:bg-accent2 disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? (
          <>
            <Loader2 size={17} className="animate-spin" /> {t("sending")}
          </>
        ) : (
          t("submit")
        )}
      </button>
    </form>
  );
}
