import Link from "next/link";
import { Instagram, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, RESTAURANT } from "@/lib/restaurant-data";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-sumi pb-28 pt-12 text-washi/85 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium text-washi">
              {RESTAURANT.name}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-vermilion-soft">
              Restaurant Japonais &amp; Traiteur · {RESTAURANT.address.city}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-washi/70">
              {RESTAURANT.tagline} Sur place, à emporter, en livraison et en
              plateaux sur mesure.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-vermilion-soft">
              Coordonnées
            </p>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-washi/80">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-vermilion-soft"
                  aria-hidden="true"
                />
                <span>{RESTAURANT.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-vermilion-soft"
                  aria-hidden="true"
                />
                <a
                  href={RESTAURANT.phone.href}
                  className="whitespace-nowrap font-medium text-washi transition-colors hover:text-vermilion-soft"
                >
                  {RESTAURANT.phone.display}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Instagram
                  className="h-4 w-4 shrink-0 text-vermilion-soft"
                  aria-hidden="true"
                />
                <a
                  href={RESTAURANT.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-washi"
                >
                  {RESTAURANT.links.instagramHandle}
                </a>
              </p>
            </address>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-vermilion-soft">
              Navigation
            </p>
            <ul className="mt-4 space-y-2 text-sm text-washi/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-washi"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/mentions-legales"
                  className="transition-colors hover:text-washi"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-washi/15 pt-6 text-xs text-washi/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {RESTAURANT.name} —{" "}
            {RESTAURANT.address.city} ({RESTAURANT.address.postalCode})
          </p>
          <p>
            Maquette de démonstration — carte et visuels publics vérifiés, à
            valider avec {RESTAURANT.manager}.
          </p>
        </div>
      </div>
    </footer>
  );
}
