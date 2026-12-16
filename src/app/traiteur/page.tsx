import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, MapPin, Phone, Sparkles } from "lucide-react";
import { CATERING_PLATTERS, RESTAURANT } from "@/lib/restaurant-data";

export const metadata: Metadata = {
  title:
    "Traiteur Sushis & Plateaux sur mesure — Villeneuve-lès-Maguelone & Montpellier Sud",
  description:
    "Service traiteur sushis et composition de plateaux sur mesure chez O' Sushi Gourmand à Villeneuve-lès-Maguelone : plateaux 40 à 60 pièces pour événements, soirées et entreprises autour de Montpellier Sud.",
  alternates: {
    canonical: "/traiteur",
  },
  openGraph: {
    url: "/traiteur",
    title: `Traiteur Sushis & Plateaux sur mesure | ${RESTAURANT.name}`,
    description:
      "Grands plateaux 40 à 60 pièces et composition sur mesure à la demande à Villeneuve-lès-Maguelone et Montpellier Sud.",
    images: [
      {
        url: "/images/assortiment-terrasse.avif",
        width: 1200,
        height: 900,
        alt: `Service traiteur sushis — ${RESTAURANT.name}`,
      },
    ],
  },
};

export default function TraiteurPage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — En-tête Traiteur SEO local */}
      <section className="border-b border-hairline bg-washi py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-vermilion-soft px-3 py-1 text-xs font-semibold text-vermilion-dark">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Traiteur &amp; Plateaux à la demande</span>
              </p>

              <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-sumi sm:text-5xl">
                Traiteur sushis à {RESTAURANT.address.city} &amp; Montpellier
                Sud
              </h1>

              <p className="mt-4 text-base leading-relaxed text-ishi">
                &laquo;&nbsp;Choisissez vos makis, california, rolls préférés,
                la quantité et la composition. Nous réalisons le plateau qui
                vous ressemble.&nbsp;&raquo;
              </p>

              <ul className="mt-5 space-y-2 text-sm text-sumi">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-vermilion"
                    aria-hidden="true"
                  />
                  <span>
                    Grands plateaux prêts à partager (40 à 60 pièces) ou sur
                    mesure
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-vermilion"
                    aria-hidden="true"
                  />
                  <span>
                    Options poisson, poulet, tempura, snacks chauds et
                    végétarien
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-vermilion"
                    aria-hidden="true"
                  />
                  <span>Sauces, gingembre et wasabi inclus</span>
                </li>
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={RESTAURANT.phone.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-sumi px-6 py-3.5 text-sm font-medium text-washi transition-colors hover:bg-vermilion"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Demander un devis · {RESTAURANT.phone.display}</span>
                </a>
                <Link
                  href="/carte"
                  className="inline-flex items-center justify-center rounded-full border border-sumi/20 bg-washi px-6 py-3.5 text-sm font-medium text-sumi transition-colors hover:border-vermilion hover:bg-tatami"
                >
                  Voir toute la carte
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-hairline bg-tatami shadow-[0_24px_60px_-32px_rgba(24,23,21,0.2)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/poke-saumon.avif"
                    alt={`Plateaux et spécialités japonaises ${RESTAURANT.name} à ${RESTAURANT.address.city}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Grands plateaux vérifiés à la carte */}
      <section className="border-b border-hairline bg-tatami/55 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
              Formats à partager
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-sumi sm:text-4xl">
              Nos grands plateaux à la carte
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CATERING_PLATTERS.map((platter) => (
              <article
                key={platter.name}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-washi p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                    <h3 className="font-serif text-2xl font-medium text-sumi">
                      {platter.name}
                    </h3>
                    <span className="shrink-0 font-serif text-2xl font-semibold tabular-nums text-vermilion-dark">
                      {platter.price}
                    </span>
                  </div>
                  {platter.detail && (
                    <p className="mt-3 text-sm leading-relaxed text-ishi">
                      {platter.detail}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc 3 — Commande sur mesure & zone locale SEO */}
      <section className="bg-washi py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-hairline bg-tatami/50 p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="font-serif text-3xl font-medium text-sumi">
                  Composition sur mesure &amp; devis direct
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ishi">
                  Pour un grand volume, un déjeuner d&apos;entreprise ou un
                  buffet privé, appelez directement le restaurant pour définir
                  la composition, les délais de préparation et le retrait ou la
                  livraison.
                </p>
                <p className="mt-2 text-xs italic text-muted">
                  Les modalités événementielles (délai minimum, volume et rayon
                  de livraison traiteur) sont confirmées sur demande par
                  téléphone.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <a
                  href={RESTAURANT.phone.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-sumi px-6 py-3.5 text-sm font-medium text-washi transition-colors hover:bg-vermilion"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Appeler · {RESTAURANT.phone.display}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-sumi/20 bg-washi px-6 py-3 text-sm font-medium text-sumi transition-colors hover:border-vermilion"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-vermilion"
                    aria-hidden="true"
                  />
                  <span>Horaires &amp; accès</span>
                </Link>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-hairline pt-6 text-xs text-ishi">
              <span className="font-semibold uppercase tracking-[0.16em] text-muted">
                Secteur :
              </span>
              {RESTAURANT.communesDesservies.map((commune) => (
                <span
                  key={commune}
                  className="rounded-full border border-hairline bg-washi px-3 py-1 font-medium text-ishi"
                >
                  {commune}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
