import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { StructuredData } from "./_components/structured-data";
import { DESCRIPTION, SITE_NAME, SITE_URL, TAGLINE } from "./_lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const TITLE = `${SITE_NAME} | ${TAGLINE}`;

// Share image comes from app/opengraph-image.tsx (auto-wired by Next).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_SG",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  icons: {
    icon: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },
};

// "cover" lets the page reach under a phone's rounded corners and home
// indicator; globals.css then keeps content clear of them with the safe area
// insets. The pinned contact bar needs this to sit above the home indicator.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      {/* Same GTM container as the legacy site — keeps GA4 history and the
          Google Ads (AW-710811234) conversion wiring in one property. */}
      <GoogleTagManager gtmId="GTM-WKHW43" />
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
