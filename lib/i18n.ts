import en from "@/messages/en.json";
import deCh from "@/messages/de-ch.json";
import deDe from "@/messages/de-de.json";
import fr from "@/messages/fr.json";
import it from "@/messages/it.json";
import es from "@/messages/es.json";
import ur from "@/messages/ur.json";
import type { Metadata } from "next";
import { type Locale, localeInfo, locales } from "./locales";
import { site } from "./site";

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
  languages["x-default"] = `${site.url}/en/${path}`;
  return { canonical: `${site.url}/${locale}/${path}`, languages };
}

/** Budget answers, formatted on the server so every browser shows the same text. */
export function budgetOptions(locale: Locale): string[] {
  const { currency, number, dir } = localeInfo[locale];
  const c = messages[locale].contact;
  const money = (n: number) => {
    const s = new Intl.NumberFormat(number, { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
    return dir === "rtl" ? `\u2066${s}\u2069` : s;
  };
  const range = (a: number, b: number) => c.budgetRange.replace("{a}", money(a)).replace("{b}", money(b));
  return [c.budgetUnder.replace("{a}", money(5000)), range(5000, 15000), range(15000, 50000), c.budgetOver.replace("{a}", money(50000)), c.budgetOpen];
}

/** Monday to Sunday, short, in the page language. */
export function weekdays(locale: Locale): string[] {
  const f = new Intl.DateTimeFormat(localeInfo[locale].lang, { weekday: "short", timeZone: "UTC" });
  return Array.from({ length: 7 }, (_, i) => f.format(new Date(Date.UTC(2024, 0, 1 + i))));
}
