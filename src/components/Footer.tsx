import Image from "next/image";
import Link from "next/link";
import { Instagram, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, RESTAURANT } from "@/lib/restaurant-data";

export function Footer() {
  return (
    <footer className="border-t border-line-dark bg-lacquer pb-24 pt-12 text-rice/80 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/40">
                <Image
                  src="/images/logo-o-sushi-gourmand.png"
                  alt={`Logo ${RESTAURANT.name}`}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </span>
              <p className="font-serif text-xl font-semibold text-rice">
                {RESTAURANT.name}
              </p>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-rice/65">
              {RESTAURANT.tagline} Sur place, à emporter, en livraison et en box
              traiteur sur mesure.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Adresse &amp; Commandes
            </p>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-rice/80">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-seal"
                  aria-hidden="true"
                />
                <span>{RESTAURANT.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-seal"
                  aria-hidden="true"
                />
                <a
                  href={RESTAURANT.phone.href}
                  className="whitespace-nowrap font-medium text-rice hover:text-gold"
                >
                  {RESTAURANT.phone.display}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Instagram
                  className="h-4 w-4 shrink-0 text-seal"
                  aria-hidden="true"
                />
                <a
                  href={RESTAURANT.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-rice"
                >
                  {RESTAURANT.links.instagramHandle}
                </a>
              </p>
            </address>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Plan du site
            </p>
            <ul className="mt-4 space-y-2 text-sm text-rice/70">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-rice">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/mentions-legales" className="hover:text-rice">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-line-dark pt-6 text-xs text-rice/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {RESTAURANT.name} ·{" "}
            {RESTAURANT.address.city} ({RESTAURANT.address.postalCode})
          </p>
          <p>
            Maquette sur-mesure — données &amp; visuels publics vérifiés, à
            valider avec {RESTAURANT.manager}.
          </p>
        </div>
      </div>
    </footer>
  );
}
