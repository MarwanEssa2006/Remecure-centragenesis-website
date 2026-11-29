import type { Metadata } from "next";
import { CorporateFooter } from "@/components/layout/CorporateFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BRAND } from "@/data/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${BRAND.name} | ${BRAND.tagline}`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Explore the CENTRAGENESIS children's 100 mL cola-flavoured oral syrup food supplement collection: Centra Genesis Kids, Ferro Genesis Kids, and Grow Genesis Kids.",
  icons: {
    icon: BRAND.logoPath,
  },
  openGraph: {
    title: `${BRAND.name} | ${BRAND.tagline}`,
    description:
      "Three targeted 100 mL cola-flavoured oral syrup food supplements for children: Centra Genesis Kids, Ferro Genesis Kids, and Grow Genesis Kids.",
    type: "website",
    siteName: BRAND.name,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="flex min-h-full flex-col bg-white text-[#111111] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#093628] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to Main Content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <CorporateFooter />
      </body>
    </html>
  );
}
