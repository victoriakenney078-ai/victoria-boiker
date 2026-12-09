import { AuthGate } from "@/components/AuthGate";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartContext";
import { Grain } from "@/components/Grain";
import { MetaPixel } from "@/components/MetaPixel";
import { googleSiteVerification, siteOrigin } from "@/lib/site";
import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const origin = siteOrigin();
const googleVerification = googleSiteVerification();

const siteDescription =
  "A private gallery for collectors who look beyond the surface of the canvas. Prices in EUR. Worldwide insured shipping. Reserve with a bank transfer.";

export const metadata: Metadata = {
  metadataBase: origin,
  title: "Victoria Boiker — Unique Art",
  description: siteDescription,
  icons: { icon: "/icon.svg" },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  openGraph: {
    title: "Victoria Boiker — Unique Art",
    description: siteDescription,
    type: "website",
    locale: "en_GB",
    siteName: "Victoria Boiker",
    images: [{ url: "/artworks/golden-descent.jpg", alt: "Golden Descent — Victoria Boiker" }],
    ...(origin ? { url: origin.origin } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Victoria Boiker — Unique Art",
    description: siteDescription,
    images: ["/artworks/golden-descent.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} overflow-x-clip`}>
      <body className="overflow-x-clip bg-navy font-sans text-ink antialiased">
        <Grain />
        <MetaPixel />
        <AuthGate>
          <CartProvider>
            {children}
            <CartDrawer />
          </CartProvider>
        </AuthGate>
      </body>
    </html>
  );
}
