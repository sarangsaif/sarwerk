export const locales = ["de-ch", "de-de", "en", "fr", "it", "es", "ur"] as const;
export type Locale = (typeof locales)[number];

/** `label` is written in its own language, `lang` is the BCP 47 tag. */
export const localeInfo: Record<Locale, { lang: string; label: string; short: string; currency: "CHF" | "EUR"; number: string; dir: "ltr" | "rtl" }> = {
  "de-ch": { lang: "de-CH", label: "Schweiz, Deutsch", short: "CH", currency: "CHF", number: "de-CH", dir: "ltr" },
  "de-de": { lang: "de-DE", label: "Deutschland und Österreich", short: "DE", currency: "EUR", number: "de-DE", dir: "ltr" },
  en: { lang: "en", label: "International, English", short: "EN", currency: "EUR", number: "en-GB", dir: "ltr" },
  fr: { lang: "fr", label: "Français", short: "FR", currency: "EUR", number: "fr-FR", dir: "ltr" },
  it: { lang: "it", label: "Italiano", short: "IT", currency: "EUR", number: "it-IT", dir: "ltr" },
  es: { lang: "es", label: "Español", short: "ES", currency: "EUR", number: "es-ES", dir: "ltr" },
  ur: { lang: "ur", label: "اردو", short: "UR", currency: "EUR", number: "en-GB", dir: "rtl" },
};

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
