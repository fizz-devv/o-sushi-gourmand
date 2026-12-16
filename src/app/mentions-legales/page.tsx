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
        className="inline-flex items-center gap-2 text-sm font-medium text-vermilion-dark transition-colors hover:text-sumi"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Retour à l&apos;accueil</span>
      </Link>

      <h1 className="mt-6 font-serif text-4xl font-medium tracking-tight text-sumi sm:text-5xl">
        Mentions légales
      </h1>

      <div className="mt-8 space-y-7 text-sm leading-relaxed text-ishi">
        <section className="rounded-2xl border border-vermilion/25 bg-tatami/70 p-6">
          <h2 className="font-serif text-2xl font-medium text-sumi">
            Maquette de démonstration
          </h2>
          <p className="mt-2.5">
            Ce site est une{" "}
            <strong className="font-medium text-sumi">
              maquette de prévisualisation
            </strong>{" "}
            conçue pour {RESTAURANT.name} à partir de la carte officielle, des
            photographies publiques et des données légales de l&apos;entreprise.
            Les horaires exacts du midi, les modalités traiteur événementielles,
            le logo vectoriel et l&apos;e-mail de contact seront confirmés avec{" "}
            {RESTAURANT.manager} avant mise en ligne sur le nom de domaine
            définitif.
          </p>
        </section>

        <section className="border-t border-hairline pt-6">
          <h2 className="font-serif text-2xl font-medium text-sumi">
            Éditeur / Établissement présenté
          </h2>
          <dl className="mt-4 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-sumi">Nom commercial :</dt>
              <dd>{RESTAURANT.name}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-sumi">Raison sociale :</dt>
              <dd>{RESTAURANT.legalEntity}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-sumi">Dirigeant :</dt>
              <dd>{RESTAURANT.manager}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-sumi">SIREN / SIRET :</dt>
              <dd>
                {RESTAURANT.siren} / {RESTAURANT.siret}
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-sumi">Adresse :</dt>
              <dd>
                {RESTAURANT.address.complement}, {RESTAURANT.address.full}
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:gap-2">
              <dt className="font-medium text-sumi">Téléphone :</dt>
              <dd>
                <a
                  href={RESTAURANT.phone.href}
                  className="font-medium text-vermilion-dark underline decoration-vermilion/40 underline-offset-2"
                >
                  {RESTAURANT.phone.display}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="border-t border-hairline pt-6">
          <h2 className="font-serif text-2xl font-medium text-sumi">
            Hébergement &amp; données personnelles
          </h2>
          <p className="mt-2.5">
            Prévisualisation technique hébergée sur Vercel. Ce site vitrine ne
            dépose aucun cookie publicitaire ni traceur tiers et ne collecte
            aucune donnée personnelle via formulaire.
          </p>
        </section>
      </div>
    </main>
  );
}
