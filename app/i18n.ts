export const locales = ["id", "en"] as const;

export type Locale = (typeof locales)[number];

export type Localized = Record<Locale, string>;

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// Bahasa Indonesia tinggal di "/", bahasa Inggris di "/en" (lihat next.config.ts).
export function localePath(locale: Locale, path: "" | "/projects" = ""): string {
  return locale === "id" ? path || "/" : `/en${path}`;
}

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}
