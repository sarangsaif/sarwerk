import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import en from "@/messages/en.json";

const archivo = localFont({ src: "../fonts/archivo.woff2", variable: "--font-archivo", weight: "100 900", declarations: [{ prop: "font-stretch", value: "62% 125%" }] });

export const metadata: Metadata = { title: `${en.notFound.title}, SARWERK`, robots: { index: false } };

/** Addresses outside every language folder. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="wrap band min-h-svh bg-field font-sans">
        <h1 className="t-xl">{en.notFound.title}</h1>
        <p className="t-lead mb-8 mt-6">{en.notFound.text}</p>
        <a className="btn" href="/en/">{en.notFound.home}</a>
      </body>
    </html>
  );
}
