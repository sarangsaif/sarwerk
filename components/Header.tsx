"use client";

import { useEffect, useRef, useState } from "react";
import { type Locale, localeInfo, locales } from "@/lib/locales";

type T = Record<"expertise" | "work" | "pricing" | "approach" | "about" | "talk" | "menu" | "close" | "region" | "home", string>;
const sections = ["expertise", "work", "pricing", "approach", "about"] as const;

export function Header({ locale, t }: { locale: Locale; t: T }) {
  const [region, setRegion] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const home = `/${locale}/`;

  useEffect(() => {
    if (!region) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setRegion(false);
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setRegion(false);
      box.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [region]);

  const regions = (
    <ul>
      {locales.map((l) => (
        <li key={l}>
          <a href={`/${l}/`} hrefLang={localeInfo[l].lang} lang={localeInfo[l].lang} dir={localeInfo[l].dir} aria-current={l === locale ? "true" : undefined}
            className="flex min-h-11 items-center px-4 py-1 hover:bg-field aria-[current]:bg-ink aria-[current]:text-paper">
            {localeInfo[l].label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <header className="wrap sticky top-0 z-40 flex h-16 items-center justify-between gap-2 bg-field sm:gap-6">
      <a href={home} aria-label={t.home} className="wordmark text-[1.3rem] sm:text-[1.6rem]" dir="ltr">SARWERK</a>
      <nav className="hidden gap-8 lg:flex">
        {sections.map((s) => <a key={s} href={`${home}#${s}`} className="join font-medium">{t[s]}</a>)}
      </nav>
      <div className="flex items-center sm:gap-2">
        <div ref={box} className="relative">
          <button type="button" aria-expanded={region} aria-controls="regions" onClick={() => setRegion(!region)} className="flex min-h-11 items-center gap-2 px-3 font-medium hover:bg-paper">
            <span className="sr-only">{t.region}: </span><span className="latin">{localeInfo[locale].short}</span>
            <svg aria-hidden width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2"><path d={region ? "M1 7l5-5 5 5" : "M1 1l5 5 5-5"} /></svg>
          </button>
          {region && <div id="regions" className="absolute end-0 top-full w-64 bg-paper shadow-[0_16px_40px_rgb(19_26_20/0.22)]">{regions}</div>}
        </div>
        <a href={`${home}#contact`} className="btn !min-h-11 !px-5 !py-2 max-sm:hidden">{t.talk}</a>
        <button type="button" onClick={() => menu.current?.showModal()} className="min-h-11 px-3 font-medium hover:bg-paper lg:hidden">{t.menu}</button>
      </div>

      <dialog ref={menu} aria-label={t.menu} className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-deep text-paper backdrop:bg-transparent open:flex open:flex-col">
        <div className="wrap flex h-16 shrink-0 items-center justify-between">
          <span className="wordmark text-[1.6rem]" dir="ltr">SARWERK</span>
          <button type="button" onClick={() => menu.current?.close()} className="min-h-11 px-3 font-medium">{t.close}</button>
        </div>
        <nav className="wrap flex grow flex-col justify-center">
          {sections.map((s, i) => (
            <a key={s} href={`${home}#${s}`} onClick={() => menu.current?.close()} className="t-xl py-2" style={{ paddingInlineStart: `${i * 1.6}rem` }}>{t[s]}</a>
          ))}
        </nav>
        <div className="wrap pb-8"><a href={`${home}#contact`} onClick={() => menu.current?.close()} className="btn btn-paper w-full">{t.talk}</a></div>
      </dialog>
    </header>
  );
}
