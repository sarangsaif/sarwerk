import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { alternates, getMessages, isLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: getMessages(locale).imprint.title, alternates: alternates(locale, "legal/"), robots: { index: false } } : {};
}

export default async function Legal({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale).imprint;
  const missing = <mark className="bg-blue px-2 py-0.5 text-paper">{t.missing}</mark>;
  return (
    <div className="wrap band min-h-[70svh] bg-paper">
      <h1 className="t-xl">{t.title}</h1>
      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <section className="lg:col-span-4 lg:col-start-4">
          <h2 className="t-md mb-2">{t.responsible}</h2>
          <p>SARWERK</p>
          {site.owner && site.address ? <address className="not-italic">{[site.owner, ...site.address].map((l) => <span key={l} className="block"><bdi>{l}</bdi></span>)}</address> : <p>{missing}</p>}
        </section>
        <section className="lg:col-span-4">
          <h2 className="t-md mb-2">{t.contact}</h2>
          <p className="latin"><bdi><a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></bdi><br /><bdi>{site.phone}</bdi></p>
        </section>
        <section className="lg:col-span-6 lg:col-start-4">
          <h2 className="t-md mb-2">{t.liability}</h2>
          <p>{t.liabilityText}</p>
        </section>
      </div>
    </div>
  );
}
