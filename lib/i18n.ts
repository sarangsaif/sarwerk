import en from "@/messages/en.json";
import deCh from "@/messages/de-ch.json";
import deDe from "@/messages/de-de.json";
import fr from "@/messages/fr.json";
import it from "@/messages/it.json";
import es from "@/messages/es.json";
import ur from "@/messages/ur.json";
import type { Metadata } from "next";
import { type Locale, localeInfo, locales } from "./locales";
import { prices, site } from "./site";

export * from "./locales";

export type Messages = typeof en;

const messages: Record<Locale, Messages> = { "de-ch": deCh, "de-de": deDe, en, fr, it, es, ur };

export const getMessages = (l: Locale) => messages[l];
export const allMessages = messages;

/** Canonical and hreflang links for one page in every locale. */
export function alternates(locale: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [localeInfo[l].lang, `${site.url}/${l}/${path}`]),
  );
  languages["de-AT"] = languages["de-DE"];
  languages["x-default"] = `${site.url}/en/${path}`;
  return { canonical: `${site.url}/${locale}/${path}`, languages };
}

/** Package prices in the currency of the page, formatted on the server so every browser shows the same text. */
export function packagePrices(locale: Locale) {
  const { currency, number, dir } = localeInfo[locale];
  const money = (n: number) => {
    const s = new Intl.NumberFormat(number, { style: "currency", currency, maximumFractionDigits: 0, useGrouping: "always" }).format(n);
    return dir === "rtl" ? `\u2066${s}\u2069` : s;
  };
  const p = prices[currency];
  return { starter: money(p.starter), growth: money(p.growth), care: money(p.care) };
}

/** Monday to Sunday, short, in the page language. */
export function weekdays(locale: Locale): string[] {
  const f = new Intl.DateTimeFormat(localeInfo[locale].lang, { weekday: "short", timeZone: "UTC" });
  return Array.from({ length: 7 }, (_, i) => f.format(new Date(Date.UTC(2024, 0, 1 + i))));
}
