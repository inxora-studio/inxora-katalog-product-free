import type { ReactNode } from "react";
import type { Viewport } from "next";
import localFont from "next/font/local";
import { siteMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { PageEffects } from "@/components/layout/page-effects";
import "./globals.css";
import "./sections.css";

export const metadata = siteMetadata;

export const viewport: Viewport = {
  themeColor: "#0e0d0b",
  colorScheme: "light",
};

const displayFont = localFont({
  src: [
    {
      path: "../../public/fonts/cormorant-garamond-latin.woff2",
      style: "normal",
      weight: "300 700",
    },
    {
      path: "../../public/fonts/cormorant-garamond-italic-latin.woff2",
      style: "italic",
      weight: "300 700",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = localFont({
  src: "../../public/fonts/manrope-latin.woff2",
  variable: "--font-body",
  weight: "200 800",
  display: "swap",
});

/**
 * Menandai dokumen "js" sebelum cat pertama agar elemen ber-data-reveal tidak
 * berkedip. Tanpa JavaScript, kelas ini tidak ada dan semua konten tetap tampil.
 */
const enableMotion = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={siteConfig.locale}
      className={`${displayFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: enableMotion }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Lewati ke konten
        </a>
        {children}
        <PageEffects />
      </body>
    </html>
  );
}
