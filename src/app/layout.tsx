import type { Metadata, Viewport } from "next";
import { Rozha_One, Mukta, Tiro_Bangla } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { WishlistProvider } from "@/components/WishlistProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { COMPANY_INFO } from "@/types";

const rozha = Rozha_One({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-rozha",
  display: "swap",
});

const mukta = Mukta({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mukta",
  display: "swap",
});

const tiroBangla = Tiro_Bangla({
  subsets: ["bengali", "latin"],
  weight: "400",
  variable: "--font-tiro-bangla",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sampradan.in"),
  title: {
    default: "Sampradan | Handcrafted Bengali Wedding Essentials - Mukut, Topor, Gachkouto",
    template: "%s | Sampradan",
  },
  description: "Discover handcrafted Bengali wedding essentials at Sampradan. Premium Mukut for brides, Topor for grooms, Gachkouto, Punya Kulo, and traditional wedding accessories. Made by skilled artisans in Kalna, West Bengal.",
  keywords: ["bengali wedding", "mukut", "topor", "gachkouto", "punya kulo", "bridal accessories", "wedding essentials", "handcrafted", "kalna", "west bengal", "sampradan"],
  authors: [{ name: "Sampradan" }],
  creator: "Sampradan",
  publisher: "Sampradan",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sampradan.in",
    siteName: "Sampradan",
    title: "Sampradan | Handcrafted Bengali Wedding Essentials",
    description: "Premium handcrafted Bengali wedding essentials - Mukut, Topor, Gachkouto, and traditional accessories.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sampradan - Bengali Wedding Essentials",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sampradan | Handcrafted Bengali Wedding Essentials",
    description: "Premium handcrafted Bengali wedding essentials - Mukut, Topor, Gachkouto, and traditional accessories.",
    images: ["/images/og-image.jpg"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#2A1518",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${rozha.variable} ${mukta.variable} ${tiroBangla.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#2A1518]">
        <CartProvider>
          <WishlistProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}