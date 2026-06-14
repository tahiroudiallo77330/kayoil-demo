import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/site/CartContext";
import { CartDrawer } from "@/components/site/CartDrawer";
import { AnimationsProvider } from "@/components/site/AnimationsProvider";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = "https://kayoil-demo.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kay'Oil — L'huile qui réveille la pousse des cheveux",
    template: "%s — Kay'Oil",
  },
  description:
    "Kay'Oil, l'huile capillaire naturelle qui stimule la pousse des cheveux. Formulée avec soin pour nourrir, fortifier et faire pousser vos cheveux. Livraison rapide en France.",
  keywords: ["huile capillaire", "pousse cheveux", "huile cheveux naturelle", "Kay'Oil", "stimuler pousse cheveux", "cheveux naturels"],
  authors: [{ name: "Kay'Oil" }],
  creator: "Kay'Oil",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Kay'Oil — L'huile qui réveille la pousse des cheveux",
    description: "L'huile capillaire naturelle pour stimuler la pousse de vos cheveux.",
    url: SITE_URL,
    siteName: "Kay'Oil",
    locale: "fr_FR",
    type: "website",
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={barlow.variable}>
      <body>
        <CartProvider store={process.env.NEXT_PUBLIC_SHOPIFY_STORE ?? "9tckww-p1.myshopify.com"}>
          <AnimationsProvider />
          <CartDrawer />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
