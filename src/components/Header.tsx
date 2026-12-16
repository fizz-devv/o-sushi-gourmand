"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, RESTAURANT } from "@/lib/restaurant-data";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line-dark bg-lacquer/95 text-rice backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/45 transition-transform group-hover:scale-105 sm:h-11 sm:w-11">
            <Image
              src="/images/logo-o-sushi-gourmand.png"
              alt={`Logo officiel ${RESTAURANT.name}`}
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-wide text-rice sm:text-xl">
              {RESTAURANT.name}
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-gold">
              Villeneuve-lès-Maguelone
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors ${
                  active
                    ? "text-rice after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:bg-seal"
                    : "text-rice/70 hover:text-rice"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href={RESTAURANT.phone.href}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-seal px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-rice transition-colors hover:bg-seal-dark"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{RESTAURANT.phone.display}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-line-dark bg-lacquer-soft text-rice md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="border-t border-line-dark bg-lacquer px-4 py-4 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-sm px-3.5 py-2.5 text-sm font-medium ${
                      active
                        ? "border-l-2 border-seal bg-lacquer-soft text-rice"
                        : "text-rice/75 hover:bg-lacquer-soft hover:text-rice"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
