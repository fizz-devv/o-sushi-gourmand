import { Navigation, Phone } from "lucide-react";
import { RESTAURANT } from "@/lib/restaurant-data";

export function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Actions rapides"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line-dark bg-lacquer/95 px-4 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={RESTAURANT.phone.href}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-seal px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-rice transition-colors hover:bg-seal-dark"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={RESTAURANT.links.googleMapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-rice/25 bg-lacquer-soft px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-rice transition-colors hover:border-gold"
        >
          <Navigation
            className="h-4 w-4 shrink-0 text-gold"
            aria-hidden="true"
          />
          <span>Itinéraire</span>
        </a>
      </div>
    </div>
  );
}
