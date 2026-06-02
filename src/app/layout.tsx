import type { Metadata, Viewport } from "next";
import { nunito } from "./fonts";
import "./globals.css";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import { ModalProvider } from "@/components/modal_context";

/**
 * RootLayout
 * ----------
 * - Provides the global layout structure for the app.
 * - Includes:
 *   1. Global <html> and <body> setup with font + language.
 *   2. Background grid (decorative).
 *   3. Navbar at the top.
 *   4. Dynamic page content (children).
 *   5. Footer at the bottom.
 *
 * Notes:
 * - Background image uses a plain <img> for performance since it's decorative
 *   and not part of the content flow.
 * - Imported Nunito font is applied via `className={nunito.variable}`.
 */

export const metadata: Metadata = {
  title: "Farmaswift | Modern Pharmacy Commerce Platform",
  description:
    "Farmaswift is a hyperlocal last-mile delivery and pharmacy commerce platform. Empowering retailers, distributors, and pharma companies with faster deliveries, real-time tracking, and intelligent inventory management.",

  keywords: [
    "Farmaswift",
    "pharmacy delivery",
    "pharma logistics",
    "hyperlocal medicine delivery",
    "last mile pharma",
    "retailer pharma platform",
    "distributor pharma platform",
    "B2B medicine supply",
    "pharmacy commerce",
  ],

  authors: [{ name: "Farmaswift Team" }],
  creator: "Farmaswift",
  publisher: "Farmaswift",

  metadataBase: new URL("https://www.farmaswift.com"), // replace with your real domain
  alternates: {
    canonical: "https://www.farmaswift.com",
  },

  openGraph: {
    type: "website",
    url: "https://www.farmaswift.com",
    title: "Farmaswift | Modern Pharmacy Commerce Platform",
    description:
      "Join 1,000+ pharmacies using Farmaswift to optimize supply chains with hyperlocal last-mile deliveries, real-time tracking, and smart pharmacy commerce tools.",
    siteName: "Farmaswift",
    images: [
      {
        url: "/assets/images/og-image.png", // <-- replace with your banner/logo
        width: 1200,
        height: 630,
        alt: "Farmaswift - Pharmacy Commerce Platform",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@farmaswift", // replace with your Twitter handle if you have one
    title: "Farmaswift | Modern Pharmacy Commerce Platform",
    description:
      "Faster deliveries. Smarter pharmacy commerce. Real-time supply chain for retailers & distributors.",
    images: ["/assets/images/og-image.png"], // same as OG image
  },

  icons: {
    icon: "/assets/icons/favicon.svg",
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Path to images on page
  const backgroundGridImage = "/assets/images/background-grid-image.svg";

  return (
    <html lang="en" className={nunito.variable}>
      <body className="font-sans relative" suppressHydrationWarning>
        {/* Decorative background grid (covers full screen) */}
        <img
          src={backgroundGridImage}
          alt=""
          aria-hidden="true"
          className="background-grid-image"
        />

        {/* Global Navigation */}
        <ModalProvider>
          <Navbar />

          {/* Page-specific content */}
          <main id="mainContent">{children}</main>
        </ModalProvider>

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
