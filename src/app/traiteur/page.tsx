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
        url: "/images/traiteur-buffet-complet.jpg",
        width: 736,
        height: 893,
        alt: `Box traiteur événementielles — ${RESTAURANT.name}`,
      },
    ],
  },
};

const CATERING_GALLERY = [
  {
    src: "/images/traiteur-box-rolls-fleurs.jpg",
    alt: "Box traiteur de California rolls garnis de fleurs comestibles et jeunes pousses",
    caption: "Box Rolls & fleurs comestibles",
  },
  {
    src: "/images/traiteur-box-makis-salades.jpg",
    alt: "Grands plateaux de makis fleuris et salades individuelles au sésame",
    caption: "Plateaux Makis & salades",
  },
  {
    src: "/images/traiteur-box-charcuterie-1.jpg",
    alt: "Box apéritive charcuterie fine, fromages affinés et fleurs comestibles",
    caption: "Box charcuterie & fromages",
  },
  {
    src: "/images/traiteur-box-charcuterie-2.jpg",
    alt: "Composition traiteur florale charcuterie et fromages sur mesure",
    caption: "Compositions événementielles",
  },
] as const;

export default function TraiteurPage() {
  return (
    <main id="contenu-principal" className="flex-1">
      {/* Bloc 1 — Hero Traiteur sombre laqué avec vraie photo buffet */}
      <section className="border-b border-line-dark bg-lacquer py-12 text-rice sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-seal" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Traiteur &amp; Box événementielles
                </p>
              </div>

              <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-rice sm:text-5xl">
                Traiteur sushis &amp; box gourmandes à {RESTAURANT.address.city}
              </h1>

              <blockquote className="mt-4 border-l-2 border-seal pl-4 text-sm italic leading-relaxed text-rice/80 sm:text-base">
                « Et si vos événements avaient aussi leur touche gourmande ?
                Choisissez vos makis, california, rolls préférés, la quantité et
                la composition. »
              </blockquote>

              <ul className="mt-5 space-y-2 text-sm text-rice/85">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>
                    Grands plateaux de 40 à 60 pièces ou composition libre sur
                    mesure
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>
                    Box événementielles fleuries : sushis, makis, rolls, salades
                    &amp; planches charcuterie / fromages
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
                  src="/images/traiteur-buffet-complet.jpg"
                  alt={`Assortiment de box traiteur événementielles — ${RESTAURANT.name}`}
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

      {/* Bloc 2 — Réalisations traiteur réelles & Matrice tarifaire */}
      <section className="border-b border-line bg-bamboo/55 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-seal-dark">
              Nos réalisations événementielles
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Box sur mesure &amp; grands plateaux à partager
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {CATERING_GALLERY.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-sm border border-line bg-rice"
              >
                <div className="relative aspect-[4/5] w-full bg-lacquer">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="px-3 py-2.5 text-xs font-medium text-ink">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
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
