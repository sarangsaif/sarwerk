import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import de from "@/messages/de-ch.json";
import en from "@/messages/en.json";

const archivo = localFont({ src: "../fonts/archivo.woff2", variable: "--font-archivo", weight: "100 900", declarations: [{ prop: "font-stretch", value: "62% 125%" }] });

export const metadata: Metadata = { title: `${de.notFound.title}, SARWERK`, robots: { index: false } };

/** Addresses outside every language folder. */
export default function GlobalNotFound() {
  return (
    <html lang="de-CH" className={archivo.variable}>
      <body className="wrap band min-h-svh bg-field font-sans">
        <h1 className="t-xl">{de.notFound.title}</h1>
        <p className="t-lead mt-6">{de.notFound.text}</p>
        <p lang="en">{en.notFound.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn" href="/de-ch/">{de.notFound.home}</a>
          <a className="btn btn-line" lang="en" href="/en/">{en.notFound.home}</a>
        </div>
      </body>
    </html>
  );
}
