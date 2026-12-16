import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { OpeningHoursCard } from "@/components/OpeningHoursCard";
import { RESTAURANT } from "@/lib/restaurant-data";

export const metadata: Metadata = {
  title: "Contact, horaires & accès à Villeneuve-lès-Maguelone",
  description:
    "Horaires d'ouverture, téléphone (06 89 17 71 81) et itinéraire Google Maps d'O' Sushi Gourmand au 34 Place des Héros, 34750 Villeneuve-lès-Maguelone.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "/contact",
    title: `Contact, horaires & accès | ${RESTAURANT.name}`,
    description:
      "34 Place des Héros, 34750 Villeneuve-lès-Maguelone — 06 89 17 71 81. Sur place, à emporter et livraison.",
  },
};

export default function ContactPage() {
  return (
    <main id="contenu-principal" className="flex-1 bg-bamboo/55">
      {/* En-tête compact sombre */}
      <section className="border-b border-line-dark bg-lacquer py-10 text-rice sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            Horaires, commandes &amp; accès
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-rice sm:text-5xl">
            Nous trouver à {RESTAURANT.address.city}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Bloc 1 — Horaires dynamiques + photo salle */}
          <div className="space-y-6 lg:col-span-6">
            <OpeningHoursCard />

            <div className="overflow-hidden rounded-sm border border-line bg-rice">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/salle.avif"
                  alt={`Salle intérieure d'${RESTAURANT.name} au 34 Place des Héros à Villeneuve-lès-Maguelone`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="px-5 py-3 text-xs text-ash">
                Salle sur place — {RESTAURANT.address.full}
              </p>
            </div>
          </div>

          {/* Bloc 2 — Carte sombre coordonnées NAP, appel & Google Maps */}
          <section className="flex flex-col justify-between rounded-sm border border-line-dark bg-lacquer p-6 text-rice sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5 border-b border-line-dark pb-4">
                <MapPin
                  className="h-4 w-4 shrink-0 text-seal"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-2xl font-semibold text-rice">
                  Coordonnées du restaurant
                </h2>
              </div>

              <address className="mt-5 not-italic">
                <p className="text-base font-semibold text-rice">
                  {RESTAURANT.name}
                </p>
                <p className="mt-1 text-sm text-rice/75">
                  {RESTAURANT.address.street}
                </p>
                <p className="text-sm text-rice/75">
                  {RESTAURANT.address.postalCode} {RESTAURANT.address.city}
                </p>

                <div className="mt-4 flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-seal"
                    aria-hidden="true"
                  />
                  <a
                    href={RESTAURANT.phone.href}
                    className="whitespace-nowrap text-base font-semibold text-rice hover:text-gold"
                  >
                    {RESTAURANT.phone.display}
                  </a>
                </div>
              </address>

              <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-sm border border-line-dark bg-lacquer-soft px-3.5 py-2 text-sm">
                <Star
                  className="h-4 w-4 fill-gold text-gold"
                  aria-hidden="true"
                />
                <span className="font-semibold text-rice">
                  {RESTAURANT.rating.display} / 5
                </span>
                <span className="text-rice/75">
                  ({RESTAURANT.rating.count} avis)
                </span>
                <span
                  className="hidden text-rice/40 sm:inline"
                  aria-hidden="true"
                >
                  ·
                </span>
                <span className="text-xs text-rice/60">
                  {RESTAURANT.rating.sourceLabel}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={RESTAURANT.phone.href}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-seal px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-rice transition-colors hover:bg-seal-dark"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Appeler · {RESTAURANT.phone.display}</span>
                </a>
                <a
                  href={RESTAURANT.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-rice/25 bg-lacquer-soft px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-rice transition-colors hover:border-gold hover:text-gold"
                >
                  <Navigation
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>Itinéraire Google Maps</span>
                </a>
              </div>

              <div className="mt-7 border-t border-line-dark pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Réseaux officiels
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={RESTAURANT.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-line-dark bg-lacquer-soft px-4 py-2 text-xs font-medium text-rice transition-colors hover:border-gold"
                  >
                    <Instagram
                      className="h-3.5 w-3.5 text-seal"
                      aria-hidden="true"
                    />
                    <span>Instagram {RESTAURANT.links.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={RESTAURANT.links.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-line-dark bg-lacquer-soft px-4 py-2 text-xs font-medium text-rice transition-colors hover:border-gold"
                  >
                    <span>Facebook Osushi Gourmand</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-line-dark pt-5 text-xs text-rice/70">
              <p className="font-medium text-rice">
                Sur place · À emporter · Livraison à domicile
              </p>
              <p className="mt-1 text-rice/55">
                {RESTAURANT.address.complement} · {RESTAURANT.address.full}
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
