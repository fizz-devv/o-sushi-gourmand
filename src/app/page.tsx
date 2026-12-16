import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { RESTAURANT, buildRestaurantJsonLd } from "@/lib/restaurant-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const HIGHLIGHTS = [
  {
    icon: UtensilsCrossed,
    title: "Carte complète & variée",
    description:
      "Sushis, makis, rolls, poke bowls, tartares, woks et bowls crousty. Sauces, gingembre et wasabi inclus.",
  },
  {
    icon: Sparkles,
    title: "Plateaux & traiteur sur mesure",
    description:
      "Grands plateaux jusqu'à 60 pièces et composition personnalisée à la demande pour vos événements.",
  },
  {
    icon: Truck,
    title: "Sur place, à emporter & livraison",
    description: `Au ${RESTAURANT.address.street} à ${RESTAURANT.address.city}, ou en livraison à domicile.`,
  },
];

export default function HomePage() {
  const jsonLd = buildRestaurantJsonLd();

  return (
    <main id="contenu-principal" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Bloc 1 — Hero */}
      <section className="border-b border-hairline bg-washi">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col items-start lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-vermilion/25 bg-tatami px-3.5 py-1.5 text-xs font-medium tracking-wide text-vermilion-dark">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-vermilion"
                  aria-hidden="true"
                />
                <span>
                  {RESTAURANT.address.city} ({RESTAURANT.address.postalCode})
                </span>
              </p>

              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-sumi sm:text-5xl lg:text-[3.35rem]">
                {RESTAURANT.name}
                <span className="mt-2 block text-2xl font-normal italic text-vermilion-dark sm:text-3xl">
                  <span className="sr-only"> — </span>
                  Sushis &amp; Traiteur à {RESTAURANT.address.city}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ishi sm:text-lg">
                {RESTAURANT.tagline} Sushis, rolls, poke bowls, woks et grands
                plateaux à partager — sur place, à emporter ou en livraison.
              </p>

              <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-hairline bg-tatami/75 px-4 py-2.5">
                <div
                  className="flex items-center gap-0.5 text-vermilion"
                  aria-label={`Note moyenne de ${RESTAURANT.rating.display} sur 5`}
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-vermilion text-vermilion"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <div className="flex items-baseline gap-1.5 text-sm">
                  <span className="font-semibold text-sumi">
                    {RESTAURANT.rating.display} / 5
                  </span>
                  <span className="text-ishi">
                    ({RESTAURANT.rating.count} avis)
                  </span>
                </div>
                <span
                  className="hidden text-hairline sm:inline"
                  aria-hidden="true"
                >
                  |
                </span>
                <span className="text-xs text-muted">
                  {RESTAURANT.rating.sourceLabel}
                </span>
              </div>

              <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-nowrap sm:items-center">
                <a
                  href={RESTAURANT.phone.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-sumi px-6 py-3.5 text-sm font-medium tracking-wide text-washi transition-colors hover:bg-vermilion"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Commander · {RESTAURANT.phone.display}</span>
                </a>
                <Link
                  href="/carte"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-sumi/20 bg-washi px-6 py-3.5 text-sm font-medium text-sumi transition-colors hover:border-vermilion hover:bg-tatami"
                >
                  <span>Voir la carte</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-5 flex items-center gap-2 text-xs text-muted sm:text-sm">
                <MapPin
                  className="h-4 w-4 shrink-0 text-vermilion"
                  aria-hidden="true"
                />
                <span>{RESTAURANT.address.full}</span>
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-hairline bg-tatami shadow-[0_24px_60px_-32px_rgba(24,23,21,0.22)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/assortiment-terrasse.avif"
                    alt={`Assortiment de rolls, nems et bowl crousty chez ${RESTAURANT.name} à ${RESTAURANT.address.city}`}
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

      {/* Bloc 2 — 3 points forts directs */}
      <section className="border-b border-hairline bg-tatami/55 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-hairline bg-washi p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-tatami/80 text-vermilion">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-sumi">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-ishi">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bloc 3 — Aperçu rapide (Carte & Traiteur) */}
      <section className="bg-washi py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              href="/carte"
              className="group overflow-hidden rounded-2xl border border-hairline bg-tatami/45 transition-colors hover:border-vermilion/60"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-tatami">
                <Image
                  src="/images/bowl-crousty.avif"
                  alt={`Bowl Crousty et spécialités ${RESTAURANT.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vermilion">
                  Restaurant · Sur place, emporter &amp; livraison
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-sumi">
                  Découvrir la carte
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ishi">
                  Sushis, makis, California, Salmon &amp; Avocado rolls, poke
                  bowls, tartares, woks et bowls crousty avec tarifs affichés.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-vermilion-dark group-hover:text-sumi">
                  <span>Consulter la carte</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              href="/traiteur"
              className="group overflow-hidden rounded-2xl border border-hairline bg-tatami/45 transition-colors hover:border-vermilion/60"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-tatami">
                <Image
                  src="/images/poke-saumon.avif"
                  alt={`Poke et plateaux traiteur sur mesure — ${RESTAURANT.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vermilion">
                  Événements &amp; entreprises
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-sumi">
                  Traiteur &amp; plateaux sur mesure
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ishi">
                  Plateaux Family (42 pcs), Mix (50 pcs), XL (60 pcs) et
                  composition à la demande autour de {RESTAURANT.address.city}{" "}
                  et Montpellier Sud.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-vermilion-dark group-hover:text-sumi">
                  <span>Voir l&apos;offre traiteur</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
