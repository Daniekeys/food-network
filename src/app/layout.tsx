import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GFBN - Global Food Business Network",
  description:
    "Creating a more value-generating food sector for the global community through collaboration, sustainability, and innovation. Join the international forum connecting food business stakeholders from farm to fork.",
  keywords: [
    "global food network",
    "food business",
    "sustainable agriculture",
    "food security",
    "international collaboration",
    "food industry",
    "farm to fork",
    "food innovation",
    "agricultural sustainability",
    "food partnerships",
  ],
  authors: [{ name: "Global Food Business Network" }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "GFBN - Global Food Business Network",
    description:
      "International forum for food business stakeholders. Creating sustainable, value-generating food systems through global collaboration.",
    images: ["/og-image.jpg"],
    type: "website",
    siteName: "GFBN",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "GFBN - Global Food Business Network",
    description:
      "Creating sustainable food systems through global collaboration.",
    images: ["/twitter-card.jpg"],
    creator: "@gfbn_official",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#D4AF37",
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
