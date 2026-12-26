import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { directMail } from "@/lib/site";
import { alternates, getMessages, isLocale } from "@/lib/i18n";

/** Position of the block about the inquiry form. Its text depends on how the form sends. */
const INQUIRY = 2;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: getMessages(locale).privacy.title, alternates: alternates(locale, "privacy/") } : {};
}

export default async function Privacy({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale).privacy;
  return (
    <div className="wrap band bg-paper">
      <h1 className="t-xl">{t.title}</h1>
      <div className="mt-14 lg:ms-[25%] lg:max-w-[52rem]">
        {t.blocks.map((b, i) => (
          <section key={b.name} className="grid gap-1 border-t-2 border-ink py-5 md:grid-cols-[1fr_2fr] md:gap-8">
            <h2 className="t-md">{b.name}</h2><p>{i === INQUIRY && directMail ? t.direct : b.text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
