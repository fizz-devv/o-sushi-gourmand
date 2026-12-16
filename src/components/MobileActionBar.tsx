import { Navigation, Phone } from "lucide-react";
import { RESTAURANT } from "@/lib/restaurant-data";

export function MobileActionBar() {
  return (
    <div
      role="region"
      aria-label="Actions rapides"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-washi/95 px-4 py-3 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={RESTAURANT.phone.href}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-sumi px-4 py-2.5 text-sm font-semibold text-washi transition-colors hover:bg-vermilion"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={RESTAURANT.links.googleMapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-sumi/20 bg-tatami px-4 py-2.5 text-sm font-semibold text-sumi transition-colors hover:border-vermilion"
        >
          <Navigation
            className="h-4 w-4 shrink-0 text-vermilion"
            aria-hidden="true"
          />
          <span>Itinéraire</span>
        </a>
      </div>
    </div>
  );
}
