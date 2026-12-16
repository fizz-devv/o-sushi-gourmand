import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Navigation, Phone, Star } from "lucide-react";
import { RESTAURANT, buildRestaurantJsonLd } from "@/lib/restaurant-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const BENTO_PRICING = [
  {
    label: "Plateaux Solo & Duo",
    price: "dès 14,90 €",
    detail: "18 à 36 pièces · Sauces, gingembre & wasabi inclus",
    href: "/carte",
  },
  {
    label: "Poke Bowls frais",
    price: "11,90 €",
    detail: "Saumon, Poulet, Crevette ou Thon (12,90 €)",
    href: "/carte",
  },
  {
    label: "Bowls Crousty + Boisson",
    price: "10,00 €",
    detail: "Tenders, Tempura, Poulet Curry, Chèvre Miel ou Cordon Bleu",
    href: "/carte",
  },
  {
    label: "Traiteur & Plateaux XL",
    price: "40 à 60 pcs",
    detail: "Family 44,90 €, Mix 50 €, XL 54,90 € & composition à la demande",
    href: "/traiteur",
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

      {/* Bloc 1 — Hero sombre laqué japonais + collage culinaire 3 vraies photos */}
      <section className="border-b border-line-dark bg-lacquer text-rice">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-seal" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                  {RESTAURANT.address.city} · Sur place · Emporter · Livraison
                </p>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-rice sm:text-5xl lg:text-[3.4rem]">
                {RESTAURANT.name}
                <span className="mt-2 block text-xl font-medium text-rice/75 sm:text-2xl">
                  Restaurant japonais &amp; traiteur sushis
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-rice/75">
                {RESTAURANT.tagline} Sushis, makis, rolls, poke bowls, woks et
                grands plateaux composés à la demande au cœur de{" "}
                {RESTAURANT.address.city}.
              </p>

              {/* Note Google vérifiée */}
              <div className="mt-6 inline-flex flex-wrap items-center gap-3 border-y border-line-dark py-3 text-sm">
                <div
                  className="flex items-center gap-0.5 text-gold"
                  aria-label={`Note Google ${RESTAURANT.rating.display} sur 5`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-gold text-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-semibold text-rice">
                  {RESTAURANT.rating.display} / 5
                </span>
                <span className="text-rice/60">
                  ({RESTAURANT.rating.count} {RESTAURANT.rating.sourceLabel})
                </span>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={RESTAURANT.phone.href}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-seal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-rice transition-colors hover:bg-seal-dark"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Commander · {RESTAURANT.phone.display}</span>
                </a>
                <Link
                  href="/carte"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-rice/25 bg-lacquer-soft px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-rice transition-colors hover:border-gold hover:text-gold"
                >
                  <span>La carte &amp; tarifs</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Collage bento asymétrique de 3 vraies photos @osushigourmand */}
            <div className="grid grid-cols-12 gap-3 lg:col-span-6">
              <div className="relative col-span-7 aspect-[4/5] overflow-hidden rounded-sm border border-line-dark bg-lacquer-soft">
                <Image
                  src="/images/traiteur-box-rolls-fleurs.jpg"
                  alt={`Box de rolls garnis de fleurs comestibles et jeunes pousses chez ${RESTAURANT.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-3">
                <div className="relative flex-1 overflow-hidden rounded-sm border border-line-dark bg-lacquer-soft">
                  <Image
                    src="/images/traiteur-buffet-complet.jpg"
                    alt={`Box traiteur événementielles sushis, charcuterie et fromages — ${RESTAURANT.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative flex-1 overflow-hidden rounded-sm border border-line-dark bg-lacquer-soft">
                  <Image
                    src="/images/bowl-crousty.avif"
                    alt={`Bowl Crousty Tenders ${RESTAURANT.name}`}
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloc 2 — Bento tarifaire direct (vrais prix vérifiés de la carte) */}
      <section className="border-b border-line bg-bamboo/70 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-seal-dark">
                À la carte aujourd&apos;hui
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-ink">
                Nos incontournables
              </h2>
            </div>
            <Link
              href="/carte"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink underline decoration-seal underline-offset-4 hover:text-seal-dark"
            >
              <span>Toute la carte (6 rubriques)</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENTO_PRICING.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex flex-col justify-between rounded-sm border border-line bg-rice p-5 transition-colors hover:border-lacquer"
              >
                <div>
                  <p className="font-serif text-2xl font-bold tabular-nums text-seal-dark">
                    {item.price}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-ink">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone">
                    {item.detail}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink group-hover:text-seal-dark">
                  <span>Découvrir</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc 3 — La passion en cuisine & Traiteur événementiel */}
      <section className="bg-rice py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 overflow-hidden rounded-sm border border-line bg-bamboo/40 lg:grid-cols-12">
            <div className="relative aspect-[4/5] w-full bg-lacquer sm:aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[360px]">
              <Image
                src="/images/chef-arthur-cuisine.jpg"
                alt={`Préparation en cuisine chez ${RESTAURANT.name} à ${RESTAURANT.address.city}`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-[center_20%]"
              />
            </div>

            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-seal-dark">
                La passion au cœur de notre cuisine
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
                En salle, à emporter ou en box traiteur sur mesure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                Chaque commande est préparée minute au{" "}
                <strong className="font-medium text-ink">
                  {RESTAURANT.address.street}
                </strong>{" "}
                : plateaux de sushis, bowls, woks et box événementielles
                fleuries (sushis, makis, charcuterie &amp; fromages) autour de
                Montpellier Sud.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/traiteur"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-lacquer px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-rice transition-colors hover:bg-seal"
                >
                  <span>Découvrir le Traiteur</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={RESTAURANT.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-ink/20 bg-rice px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-seal"
                >
                  <Navigation
                    className="h-3.5 w-3.5 text-seal"
                    aria-hidden="true"
                  />
                  <span>Itinéraire Google Maps</span>
                </a>
              </div>

              <p className="mt-5 flex items-center gap-2 text-xs text-ash">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-seal"
                  aria-hidden="true"
                />
                <span>{RESTAURANT.address.full}</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
