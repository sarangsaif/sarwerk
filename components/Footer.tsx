import type { Locale, Messages } from "@/lib/i18n";
import { Cut } from "./Cut";

export function Footer({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <footer className="on-dark wrap overflow-clip bg-deep pb-8 pt-16 text-paper">
      <Cut />
      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <p>{t.footer.line}</p>
        <nav className="flex gap-6">
          <a className="join" href={`/${locale}/legal/`}>{t.footer.imprint}</a>
          <a className="join" href={`/${locale}/privacy/`}>{t.footer.privacy}</a>
        </nav>
      </div>
    </footer>
  );
}
