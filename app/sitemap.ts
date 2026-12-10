import type { MetadataRoute } from "next";
import { locales, paths } from "./i18n";
import { absoluteUrl, languageUrls } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      alternates: { languages: languageUrls(path) },
    })),
  );
}
