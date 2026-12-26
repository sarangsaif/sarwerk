"use client";

import { useParams } from "next/navigation";

export function NotFoundText({ t }: { t: Record<string, { title: string; text: string; home: string }> }) {
  const { locale } = useParams<{ locale?: string }>();
  const l = locale && t[locale] ? locale : "en";
  return (
    <div className="wrap band min-h-[70svh] bg-paper">
      <h1 className="t-xl">{t[l].title}</h1>
      <p className="t-lead mb-8 mt-6">{t[l].text}</p>
      <a className="btn" href={`/${l}/`}>{t[l].home}</a>
    </div>
  );
}
