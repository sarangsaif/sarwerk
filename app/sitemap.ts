import type { MetadataRoute } from "next";
import { alternates, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "privacy/"].flatMap((path) =>
    locales.map((l) => ({ url: `${site.url}/${l}/${path}`, alternates: { languages: alternates(l, path)!.languages as Record<string, string> } })),
  );
}
