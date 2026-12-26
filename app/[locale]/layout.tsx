import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageHint } from "@/components/LanguageHint";
import { allMessages, getMessages, isLocale, localeInfo, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

const archivo = localFont({ src: "../../fonts/archivo.woff2", variable: "--font-archivo", weight: "100 900", declarations: [{ prop: "font-stretch", value: "62% 125%" }], display: "swap" });
const nastaliq = localFont({
  src: [
    { path: "../../fonts/noto-nastaliq-urdu-arabic-400-normal.woff2", weight: "400" },
    { path: "../../fonts/noto-nastaliq-urdu-arabic-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-nastaliq", display: "swap", preload: false,
});

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: "#b1c09f" };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getMessages(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: meta.title, template: "%s, SARWERK" },
    description: meta.description,
    openGraph: { type: "website", siteName: "SARWERK", title: meta.title, description: meta.description, locale: localeInfo[locale].lang.replace("-", "_"), images: [{ url: "/render/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { lang, dir } = localeInfo[locale];
  const m = getMessages(locale);
  const hints = Object.fromEntries(locales.map((l) => [l, allMessages[l].suggest]));
  return (
    <html lang={lang} dir={dir} className={`${archivo.variable} ${nastaliq.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="btn fixed start-4 top-3 z-50 -translate-y-24 focus:translate-y-0">{m.nav.skip}</a>
        <Header locale={locale} t={m.nav} />
        <main id="main">{children}</main>
        <Footer locale={locale} t={m} />
        <LanguageHint locale={locale} hints={hints} />
      </body>
    </html>
  );
}
