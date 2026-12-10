import type { Metadata } from "next";
import { getDictionary } from "./dictionaries";
import { appFont } from "./font";
import { defaultLocale } from "./i18n";
import Plush from "./plush";
import { siteUrl } from "./seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "404 | Vannesa Tania",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${appFont.variable} h-full antialiased`}>
      <body className="not-found">
        <main>
          <Plush name="bunny" text={getDictionary(defaultLocale).plush} />
          <p className="not-found-code">
            404<span className="title-dot">.</span>
          </p>
          <h1>Page not found</h1>
          <p lang="id">Halaman tidak ditemukan.</p>
          <div>
            {/* Tautan biasa, karena halaman ini berada di luar layout aplikasi. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="button" href="/">
              Back to home
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="button button-light" href="/id" lang="id">
              Kembali ke beranda
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
