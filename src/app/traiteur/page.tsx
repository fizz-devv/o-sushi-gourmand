import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, MapPin, Phone } from "lucide-react";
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
      {/* Bloc 1 — Hero Traiteur sombre laqué */}
      <section className="border-b border-line-dark bg-lacquer py-12 text-rice sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-seal" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Traiteur &amp; Plateaux à la demande
                </p>
              </div>

              <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-rice sm:text-5xl">
                Traiteur sushis à {RESTAURANT.address.city} &amp; Montpellier
                Sud
              </h1>

              <blockquote className="mt-4 border-l-2 border-seal pl-4 text-sm italic leading-relaxed text-rice/80 sm:text-base">
                « Choisissez vos makis, california, rolls préférés, la quantité
                et la composition. Nous réalisons le plateau qui vous
                ressemble. »
              </blockquote>

              <ul className="mt-5 space-y-2 text-sm text-rice/85">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>
                    Grands formats de 40 à 60 pièces ou composition libre sur
                    mesure
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>
                    Assortiments poisson, poulet, tempura, snacks chauds et
                    végétarien
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{RESTAURANT.menuFootnote}</span>
                </li>
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={RESTAURANT.phone.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-seal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-rice transition-colors hover:bg-seal-dark"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Devis direct · {RESTAURANT.phone.display}</span>
                </a>
                <Link
                  href="/carte"
                  className="inline-flex items-center justify-center rounded-sm border border-rice/25 bg-lacquer-soft px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-rice transition-colors hover:border-gold hover:text-gold"
                >
                  Consulter la carte
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-line-dark bg-lacquer-soft">
                <Image
                  src="/images/assortiment-terrasse.avif"
                  alt={`Assortiment de plateaux et rolls — service traiteur ${RESTAURANT.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Matrice tarifaire des grands plateaux vérifiés */}
      <section className="border-b border-line bg-bamboo/55 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-seal-dark">
              Formats à partager
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Les grands plateaux à la carte
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CATERING_PLATTERS.map((platter) => (
              <article
                key={platter.name}
                className="rounded-sm border border-line bg-rice p-6 sm:p-7"
              >
                <div className="flex items-baseline justify-between gap-4 border-b-2 border-lacquer pb-3">
                  <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                    {platter.name}
                  </h3>
                  <span className="shrink-0 font-serif text-xl font-bold tabular-nums text-seal-dark sm:text-2xl">
                    {platter.price}
                  </span>
                </div>
                {platter.detail && (
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    {platter.detail}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc 3 — Commande sur mesure & secteur Montpellier Sud */}
      <section className="bg-rice py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-line bg-bamboo/45 p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="font-serif text-3xl font-semibold text-ink">
                  Devis traiteur &amp; grandes commandes
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  Pour un déjeuner d&apos;entreprise, un anniversaire ou un
                  buffet privé, appelez directement le restaurant pour composer
                  vos plateaux et convenir du retrait ou de la livraison.
                </p>
                <p className="mt-2 text-xs italic text-ash">
                  Modalités événementielles (délai minimum, volume et zone de
                  livraison traiteur) confirmées par téléphone.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <a
                  href={RESTAURANT.phone.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-lacquer px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-rice transition-colors hover:bg-seal"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Appeler · {RESTAURANT.phone.display}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-ink/20 bg-rice px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-seal"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-seal"
                    aria-hidden="true"
                  />
                  <span>Horaires &amp; accès</span>
                </Link>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-line pt-6 text-xs text-stone">
              <span className="font-semibold uppercase tracking-[0.16em] text-ash">
                Secteur :
              </span>
              {RESTAURANT.communesDesservies.map((commune) => (
                <span
                  key={commune}
                  className="rounded-sm border border-line bg-rice px-3 py-1 font-medium text-stone"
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
