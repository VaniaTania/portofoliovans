export const locales = ["en", "id"] as const;
export const paths = ["", "/projects"] as const;

export type Locale = (typeof locales)[number];
export type Path = (typeof paths)[number];

export const defaultLocale: Locale = "en";

export type Localized = Record<Locale, string>;

// Bahasa bawaan (Inggris) tinggal di "/", bahasa Indonesia di "/id".
export function localePath(locale: Locale, path: Path = ""): string {
  return locale === defaultLocale ? path || "/" : `/${locale}${path}`;
}

// Semua halaman situs. Rute app/[[...path]] hanya melayani daftar ini.
export const routes = locales.flatMap((locale) =>
  paths.map((path) => ({
    locale,
    path,
    segments: localePath(locale, path).split("/").filter(Boolean),
  })),
);

export function resolveRoute(segments: string[] = []) {
  const target = segments.join("/");
  return routes.find((route) => route.segments.join("/") === target);
}

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}
