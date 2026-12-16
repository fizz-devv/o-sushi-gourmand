import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RESTAURANT } from "@/lib/restaurant-data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de ${RESTAURANT.name} (${RESTAURANT.legalEntity}) à ${RESTAURANT.address.city}.`,
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <main
      id="contenu-principal"
      className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-seal-dark transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Retour à l&apos;accueil</span>
      </Link>

      <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Mentions légales
      </h1>

      <div className="mt-8 space-y-7 text-sm leading-relaxed text-stone">
        <section className="rounded-sm border-l-2 border-seal bg-bamboo/70 p-6">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Maquette de démonstration
          </h2>
          <p className="mt-2.5">
            Ce site est une{" "}
            <strong className="font-medium text-ink">
              maquette de prévisualisation
            </strong>{" "}
            réalisée pour {RESTAURANT.name} à partir de la carte officielle, des
            photographies publiques et des données légales vérifiées de
            l&apos;entreprise. Les horaires exacts du midi, les modalités
            traiteur événementielles, le logo vectoriel et l&apos;e-mail de
            contact seront validés avec {RESTAURANT.manager} avant mise en ligne
            définitive.
          </p>
        </section>

        <section className="border-t border-line pt-6">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Établissement présenté
          </h2>
          <dl className="mt-4 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-ink">Nom commercial :</dt>
              <dd>{RESTAURANT.name}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-ink">Raison sociale :</dt>
              <dd>{RESTAURANT.legalEntity}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-ink">Dirigeant :</dt>
              <dd>{RESTAURANT.manager}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-ink">SIREN / SIRET :</dt>
              <dd>
                {RESTAURANT.siren} / {RESTAURANT.siret}
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-ink">Adresse :</dt>
              <dd>
                {RESTAURANT.address.complement}, {RESTAURANT.address.full}
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-ink">Téléphone :</dt>
              <dd>
                <a
                  href={RESTAURANT.phone.href}
                  className="font-medium text-seal-dark underline decoration-seal/40 underline-offset-2"
                >
                  {RESTAURANT.phone.display}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="border-t border-line pt-6">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Hébergement &amp; données personnelles
          </h2>
          <p className="mt-2.5">
            Prévisualisation technique hébergée sur Vercel. Aucun cookie
            publicitaire ni traceur comportemental n&apos;est déposé sur cette
            maquette vitrine.
          </p>
        </section>
      </div>
    </main>
  );
}
