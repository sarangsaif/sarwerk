import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { Expertise } from "@/components/Expertise";
import { Hero } from "@/components/Hero";
import { Pricing } from "@/components/Pricing";
import { Span } from "@/components/Span";
import { Work } from "@/components/Work";
import { alternates, packagePrices, getMessages, isLocale, localeInfo, weekdays } from "@/lib/i18n";
import { directMail, site } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

/** Unknown first folders go to the global not-found page. */
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { alternates: alternates(locale) } : {};
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);
  const prices = packagePrices(locale);
  const topics = [...(["starter", "growth"] as const).map((id) => ({ id, label: `${m.pricing.items[id].name}, ${prices[id]}` })), { id: "other", label: m.contact.other }];
  const jsonLd = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "SARWERK", url: `${site.url}/${locale}/`, email: site.email, telephone: site.phone, description: m.meta.description, inLanguage: localeInfo[locale].lang };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero t={m.hero} rtl={localeInfo[locale].dir === "rtl"} />
      <Expertise t={m.expertise} />
      <Work t={m.work} days={weekdays(locale)} />
      <Pricing t={m.pricing} prices={prices} />
      <Approach t={m.approach} />
      <Span t={m.span} />
      <About t={m.about} />
      <Contact t={m.contact} topics={topics} direct={directMail} />
    </>
  );
}
