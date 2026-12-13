import type { Metadata } from "next";
import { site } from "@/lib/site";
import "./globals.css";

const icon =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#c92b3a"/><path d="M4.5 24.5 12.8 10.5 17.2 17.4 20.4 13 27.5 24.5Z" fill="#fff"/></svg>',
  );

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  icons: { icon },
  other: { "claude:search": site.search },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The artifact viewer sets data-theme on <html>, so skip the hydration warning for it.
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* A stylesheet link (not next/font) so the static export needs no font download at build time. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Semi+Condensed:wght@600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
