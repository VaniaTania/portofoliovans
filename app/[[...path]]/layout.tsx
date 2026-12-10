import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { appFont } from "../font";
import { resolveRoute } from "../i18n";
import { siteUrl } from "../seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export default async function RootLayout({ children, params }: LayoutProps<"/[[...path]]">) {
  const route = resolveRoute((await params).path);
  if (!route) notFound();

  return (
    <html
      lang={route.locale}
      className={`${appFont.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
