import Link from "next/link";
import { localePath, locales, type Locale, type Path } from "./i18n";

const names: Record<Locale, string> = { id: "Bahasa Indonesia", en: "English" };

export default function LanguageSwitch({
  locale,
  label,
  path,
}: {
  locale: Locale;
  label: string;
  path?: Path;
}) {
  return (
    <div className="language-switch" role="group" aria-label={label}>
      {locales.map((code) => (
        <Link
          key={code}
          href={localePath(code, path)}
          hrefLang={code}
          lang={code}
          scroll={false}
          aria-label={names[code]}
          aria-current={code === locale ? "true" : undefined}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
