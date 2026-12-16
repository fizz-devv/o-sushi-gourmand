import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { RESTAURANT, SITE_URL } from "@/lib/restaurant-data";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${RESTAURANT.name} — Restaurant Japonais & Traiteur Sushis à Villeneuve-lès-Maguelone (34750)`,
    template: `%s | ${RESTAURANT.name}`,
  },
  description:
    "O' Sushi Gourmand à Villeneuve-lès-Maguelone (34 Place des Héros) : sushis, makis, rolls, poke bowls, woks et plateaux traiteur sur mesure. Sur place, à emporter et livraison — 06 89 17 71 81.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: RESTAURANT.name,
    title: `${RESTAURANT.name} — Sushis & Traiteur à Villeneuve-lès-Maguelone`,
    description:
      "Des saveurs fraîches, une passion gourmande. Sushis, rolls, poke bowls, woks et plateaux sur mesure à Villeneuve-lès-Maguelone (4,5/5 sur 136 avis Google).",
    images: [
      {
        url: "/images/plateau-sushis.jpg",
        width: 1200,
        height: 900,
        alt: `Plateau de sushis — ${RESTAURANT.name} à Villeneuve-lès-Maguelone`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESTAURANT.name} — Sushis & Traiteur à Villeneuve-lès-Maguelone`,
    description:
      "Sushis, rolls, poke bowls, woks et plateaux traiteur sur mesure au 34 Place des Héros, Villeneuve-lès-Maguelone. 06 89 17 71 81.",
    images: ["/images/plateau-sushis.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-washi font-sans text-sumi antialiased selection:bg-vermilion-soft selection:text-sumi">
        <div
          role="note"
          className="border-b border-hairline bg-tatami px-4 py-2 text-center text-[11px] leading-snug text-ishi sm:text-xs"
        >
          <span className="font-semibold text-sumi">
            Maquette de démonstration
          </span>{" "}
          — réalisée d&apos;après la carte et les photos publiques d&apos;
          {RESTAURANT.name} (horaires du midi &amp; modalités traiteur à
          confirmer avec Arthur Tronel).
        </div>
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
