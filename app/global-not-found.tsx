import type { Metadata } from "next";
import { appFont } from "./font";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | Vannesa Tania",
};

export default function GlobalNotFound() {
  return (
    <html lang="id" className={`${appFont.variable} h-full antialiased`}>
      <body className="not-found">
        <main>
          <p className="not-found-code">
            404<span className="title-dot">.</span>
          </p>
          <h1>Halaman tidak ditemukan</h1>
          <p lang="en">This page could not be found.</p>
          <div>
            {/* Tautan biasa, karena halaman ini berada di luar layout aplikasi. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="button" href="/">
              Kembali ke beranda
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="button button-light" href="/en" lang="en">
              Back to home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
