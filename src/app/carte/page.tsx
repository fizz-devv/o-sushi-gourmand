import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { InteractiveMenu } from "@/components/InteractiveMenu";
import { RESTAURANT } from "@/lib/restaurant-data";

export const metadata: Metadata = {
  title: "La carte & tarifs — Sushis, Rolls, Poke Bowls & Woks",
  description:
    "Carte complète d'O' Sushi Gourmand à Villeneuve-lès-Maguelone : plateaux 18 à 60 pièces, sushis, makis, California rolls, poke bowls, tartares, bowls crousty, woks et snacks. Commande au 06 89 17 71 81.",
  alternates: {
    canonical: "/carte",
  },
  openGraph: {
    url: "/carte",
    title: `La carte & tarifs | ${RESTAURANT.name}`,
    description:
      "Plateaux 18 à 60 pièces, sushis, makis, rolls, poke bowls, woks et snacks à Villeneuve-lès-Maguelone.",
  },
};

export default function CartePage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — En-tête court */}
      <section className="border-b border-hairline bg-washi py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
                La carte officielle
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-sumi sm:text-5xl">
                Sushis, rolls, poke &amp; woks
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ishi">
                Sur place, à emporter ou en livraison à {RESTAURANT.address.city}
                . {RESTAURANT.menuFootnote}
              </p>
            </div>
            <a
              href={RESTAURANT.phone.href}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-sumi px-6 py-3.5 text-sm font-medium text-washi transition-colors hover:bg-vermilion"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Commander · {RESTAURANT.phone.display}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Carte interactive par onglets */}
      <section className="border-b border-hairline bg-tatami/55 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <InteractiveMenu />
        </div>
      </section>

      {/* Bloc 3 — Renvoi Traiteur / Plateaux sur mesure */}
      <section className="bg-washi py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-hairline bg-sumi p-6 text-washi sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vermilion-soft">
                Plateaux sur mesure
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium sm:text-3xl">
                Un événement, un anniversaire ou un repas d&apos;équipe ?
              </h2>
              <p className="mt-1.5 text-sm text-washi/75">
                Composez vos plateaux à la demande (makis, california, rolls et
                quantités au choix).
              </p>
            </div>
            <Link
              href="/traiteur"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-washi px-6 py-3 text-sm font-semibold text-sumi transition-colors hover:bg-vermilion-soft"
            >
              <span>Voir le service traiteur</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
