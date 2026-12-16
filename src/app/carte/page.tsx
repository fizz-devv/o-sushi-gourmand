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
      {/* Bloc 1 — En-tête laqué noir compact */}
      <section className="border-b border-line-dark bg-lacquer py-10 text-rice sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Carte officielle · {RESTAURANT.address.city}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-rice sm:text-5xl">
                La carte &amp; nos tarifs
              </h1>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-rice/75">
                Sur place, à emporter ou en livraison.{" "}
                {RESTAURANT.menuFootnote}
              </p>
            </div>
            <a
              href={RESTAURANT.phone.href}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-seal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-rice transition-colors hover:bg-seal-dark"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Commander · {RESTAURANT.phone.display}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Planche menu interactive */}
      <section className="border-b border-line bg-bamboo/55 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <InteractiveMenu />
        </div>
      </section>

      {/* Bloc 3 — Bandeau Traiteur */}
      <section className="bg-rice py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-5 rounded-sm border border-line-dark bg-lacquer p-6 text-rice sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Composition à la demande
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold sm:text-3xl">
                Besoin de grands plateaux ou d&apos;un buffet sur mesure ?
              </h2>
            </div>
            <Link
              href="/traiteur"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-rice px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-gold hover:text-lacquer"
            >
              <span>Voir l&apos;offre Traiteur</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
