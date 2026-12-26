import { NotFoundText } from "@/components/NotFoundText";
import { allMessages, locales } from "@/lib/i18n";

export default function NotFound() {
  return <NotFoundText t={Object.fromEntries(locales.map((l) => [l, allMessages[l].notFound]))} />;
}
