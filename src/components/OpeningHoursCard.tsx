"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { OPENING_HOURS } from "@/lib/restaurant-data";

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function getParisNow(): { dayIndex: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);

  return { dayIndex: map[weekday] ?? 1, minutes: hour * 60 + minute };
}

export function OpeningHoursCard() {
  const [status, setStatus] = useState<{
    dayIndex: number;
    isOpen: boolean;
  } | null>(null);

  useEffect(() => {
    const compute = () => {
      const { dayIndex, minutes } = getParisNow();
      const today = OPENING_HOURS.find((d) => d.dayIndex === dayIndex);
      const isOpen =
        today?.slots.some(
          (slot) =>
            minutes >= parseMinutes(slot.open) &&
            minutes < parseMinutes(slot.close)
        ) ?? false;
      setStatus({ dayIndex, isOpen });
    };
    compute();
    const timer = setInterval(compute, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="rounded-sm border border-line bg-rice p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-lacquer pb-4">
        <div className="flex items-center gap-2.5">
          <Clock className="h-4 w-4 shrink-0 text-seal" aria-hidden="true" />
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Horaires d&apos;ouverture
          </h2>
        </div>

        {status && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
              status.isOpen
                ? "bg-matcha-soft text-matcha"
                : "bg-bamboo text-stone"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                status.isOpen ? "bg-matcha" : "bg-ash"
              }`}
              aria-hidden="true"
            />
            {status.isOpen ? "Ouvert" : "Fermé"}
          </span>
        )}
      </div>

      <dl className="mt-4 divide-y divide-line/80 text-sm">
        {OPENING_HOURS.map((day) => {
          const isToday = status?.dayIndex === day.dayIndex;
          return (
            <div
              key={day.dayName}
              className={`flex items-center justify-between gap-4 py-2.5 ${
                isToday ? "font-semibold text-ink" : "text-stone"
              }`}
            >
              <dt className="flex items-center gap-2">
                <span>{day.dayName}</span>
                {isToday && (
                  <span className="rounded-sm bg-seal-tint px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-seal-dark">
                    Aujourd&apos;hui
                  </span>
                )}
              </dt>
              <dd className="text-right tabular-nums">{day.display}</dd>
            </div>
          );
        })}
      </dl>

      <p className="mt-4 text-xs italic text-ash">
        Horaires relevés sur les fiches publiques (créneaux du midi mardi au
        vendredi à confirmer directement au restaurant ou par téléphone).
      </p>
    </section>
  );
}
