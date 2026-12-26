"use client";

import { useEffect, useState } from "react";
import { type Locale, localeInfo, locales } from "@/lib/locales";

const KEY = "sarwerk-language-hint";
type Hint = { text: string; yes: string; no: string };

/** The first browser language we publish in. Region first, then language alone. */
function preferred(): Locale | null {
  for (const raw of navigator.languages ?? [navigator.language]) {
    const tag = raw.toLowerCase();
    const exact = locales.find((l) => localeInfo[l].lang.toLowerCase() === tag);
    if (exact) return exact;
    const base = tag.split("-")[0];
    if (base === "de") return "de-de";
    const loose = locales.find((l) => l === base);
    if (loose) return loose;
  }
  return null;
}

/** Offers another language version. Never redirects. */
export function LanguageHint({ locale, hints }: { locale: Locale; hints: Record<string, Hint> }) {
  const [to, setTo] = useState<Locale | null>(null);
  useEffect(() => {
    try { if (localStorage.getItem(KEY)) return; } catch { /* storage can be blocked */ }
    const p = preferred();
    if (p && p !== locale) setTo(p);
  }, [locale]);
  if (!to) return null;
  const remember = () => { try { localStorage.setItem(KEY, "1"); } catch { /* fine */ } };
  return (
    <aside lang={localeInfo[to].lang} dir={localeInfo[to].dir} className="z-40 flex flex-wrap items-center gap-x-5 gap-y-1 bg-paper max-md:px-5 max-md:py-2 md:fixed md:bottom-4 md:right-4 md:p-4 md:shadow-[0_16px_40px_rgb(19_26_20/0.28)]">
      <p>{hints[to].text}</p>
      <div className="flex gap-2">
        <a href={`/${to}/`} onClick={remember} className="btn !min-h-11 !px-4 !py-2">{hints[to].yes}</a>
        <button type="button" onClick={() => { remember(); setTo(null); }} className="min-h-11 px-3 underline underline-offset-4">{hints[to].no}</button>
      </div>
    </aside>
  );
}
