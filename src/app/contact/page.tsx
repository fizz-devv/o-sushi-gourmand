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
    <main id="contenu-principal" className="flex-1 bg-tatami/55">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
            Horaires &amp; coordonnées
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-sumi sm:text-5xl">
            Contact &amp; accès à {RESTAURANT.address.city}
          </h1>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Bloc 1 — Horaires dynamiques */}
          <div className="space-y-6 lg:col-span-6">
            <OpeningHoursCard />

            <div className="overflow-hidden rounded-2xl border border-hairline bg-washi">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/salle.avif"
                  alt={`Salle intérieure d'${RESTAURANT.name} au 34 Place des Héros à Villeneuve-lès-Maguelone`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="px-5 py-3 text-xs text-muted">
                Salle sur place — {RESTAURANT.address.full}
              </p>
            </div>
          </div>

          {/* Bloc 2 — Coordonnées NAP exactes, appel & itinéraire Google Maps */}
          <section className="flex flex-col justify-between rounded-2xl border border-hairline bg-washi p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5 border-b border-hairline pb-4">
                <MapPin
                  className="h-4 w-4 shrink-0 text-vermilion"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-2xl font-medium text-sumi">
                  Coordonnées du restaurant
                </h2>
              </div>

              <address className="mt-5 not-italic">
                <p className="text-base font-semibold text-sumi">
                  {RESTAURANT.name}
                </p>
                <p className="mt-1 text-sm text-ishi">
                  {RESTAURANT.address.street}
                </p>
                <p className="text-sm text-ishi">
                  {RESTAURANT.address.postalCode} {RESTAURANT.address.city}
                </p>

                <div className="mt-4 flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-vermilion"
                    aria-hidden="true"
                  />
                  <a
                    href={RESTAURANT.phone.href}
                    className="whitespace-nowrap text-base font-semibold text-sumi transition-colors hover:text-vermilion-dark"
                  >
                    {RESTAURANT.phone.display}
                  </a>
                </div>
              </address>

              <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-hairline bg-tatami/70 px-3.5 py-2 text-sm">
                <Star
                  className="h-4 w-4 fill-vermilion text-vermilion"
                  aria-hidden="true"
                />
                <span className="font-semibold text-sumi">
                  {RESTAURANT.rating.display} / 5
                </span>
                <span className="text-ishi">
                  ({RESTAURANT.rating.count} avis)
                </span>
                <span
                  className="hidden text-muted sm:inline"
                  aria-hidden="true"
                >
                  ·
                </span>
                <span className="text-xs text-muted">
                  {RESTAURANT.rating.sourceLabel}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={RESTAURANT.phone.href}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-sumi px-5 py-3 text-sm font-medium text-washi transition-colors hover:bg-vermilion"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Appeler · {RESTAURANT.phone.display}</span>
                </a>
                <a
                  href={RESTAURANT.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-sumi/20 bg-tatami/70 px-5 py-3 text-sm font-medium text-sumi transition-colors hover:border-vermilion hover:bg-tatami"
                >
                  <Navigation
                    className="h-4 w-4 shrink-0 text-vermilion"
                    aria-hidden="true"
                  />
                  <span>Itinéraire Google Maps</span>
                </a>
              </div>

              <div className="mt-7 border-t border-hairline pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  Réseaux officiels
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={RESTAURANT.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-tatami/55 px-4 py-2 text-xs font-medium text-sumi transition-colors hover:border-vermilion"
                  >
                    <Instagram
                      className="h-3.5 w-3.5 text-vermilion"
                      aria-hidden="true"
                    />
                    <span>Instagram {RESTAURANT.links.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={RESTAURANT.links.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-tatami/55 px-4 py-2 text-xs font-medium text-sumi transition-colors hover:border-vermilion"
                  >
                    <span>Facebook Osushi Gourmand</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-hairline pt-5 text-xs text-ishi">
              <p className="font-medium text-sumi">
                Sur place · À emporter · Livraison à domicile
              </p>
              <p className="mt-1 text-muted">
                {RESTAURANT.address.complement} · {RESTAURANT.address.full}
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
