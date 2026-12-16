"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, RESTAURANT } from "@/lib/restaurant-data";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-washi/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sumi/15 bg-sumi text-washi transition-colors group-hover:bg-vermilion"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-vermilion transition-colors group-hover:bg-washi" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-tight text-sumi sm:text-2xl">
              {RESTAURANT.name}
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
              {RESTAURANT.address.city}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  active
                    ? "text-sumi after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-vermilion"
                    : "text-ishi hover:text-sumi"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={RESTAURANT.phone.href}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-sumi px-5 py-2.5 text-sm font-medium text-washi transition-colors hover:bg-vermilion"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{RESTAURANT.phone.display}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-tatami/70 text-sumi md:hidden"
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
          className="border-t border-hairline bg-washi px-4 py-4 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-tatami text-sumi"
                        : "text-ishi hover:bg-tatami/50 hover:text-sumi"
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
