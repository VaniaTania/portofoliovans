import "server-only";

import type { Metadata } from "next";
import { getDictionary } from "./dictionaries";
import { defaultLocale, localePath, locales, type Locale, type Path } from "./i18n";

// Di Vercel terisi otomatis. Di hosting lain, isi SITE_URL dengan alamat situs.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export function absoluteUrl(locale: Locale, path: Path): string {
  return new URL(localePath(locale, path), siteUrl).href;
}

export function languageUrls(path: Path): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((locale) => [locale, absoluteUrl(locale, path)]),
  ) as Record<Locale, string>;
}

export function pageMetadata(locale: Locale, path: Path): Metadata {
  const { meta, ogLocale } = getDictionary(locale);
  const isHome = path === "";
  const title = isHome ? meta.title : meta.projectsTitle;
  const description = isHome ? meta.description : meta.projectsDescription;
  const url = absoluteUrl(locale, path);
  const images = [
    { url: "/opengraph-image", width: 1200, height: 630, alt: "Vannesa Tania" },
  ];

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languageUrls(path), "x-default": absoluteUrl(defaultLocale, path) },
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "Vannesa Tania",
      locale: ogLocale,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
