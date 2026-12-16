"use client";

import { useState } from "react";
import { MENU_TABS, RESTAURANT } from "@/lib/restaurant-data";

export function InteractiveMenu() {
  const [activeTabId, setActiveTabId] = useState(MENU_TABS[0].id);
  const currentTab =
    MENU_TABS.find((t) => t.id === activeTabId) ?? MENU_TABS[0];

  return (
    <div>
      {/* Barre d'onglets style menu japonais */}
      <div
        role="tablist"
        aria-label="Catégories de la carte"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-line pb-4"
      >
        {MENU_TABS.map((tab) => {
          const active = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTabId(tab.id)}
              className={`shrink-0 rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                active
                  ? "border-lacquer bg-lacquer text-rice"
                  : "border-line bg-rice text-stone hover:border-ink/40 hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Planche menu 2 colonnes */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {currentTab.sections.map((section) => (
          <article
            key={section.id}
            className="rounded-sm border border-line bg-rice p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-3 border-b-2 border-lacquer pb-3.5">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {section.title}
                </h2>
                {section.note && (
                  <p className="mt-1 text-xs text-stone">{section.note}</p>
                )}
              </div>
              <span
                aria-hidden="true"
                className="mt-1 h-2.5 w-2.5 shrink-0 bg-seal"
              />
            </div>

            <ul className="mt-4 divide-y divide-line/80">
              {section.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink">{item.name}</p>
                    {item.detail && (
                      <p className="mt-0.5 text-xs leading-relaxed text-ash">
                        {item.detail}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 font-serif text-base font-bold tabular-nums text-seal-dark">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-5 text-xs text-ash">
        {RESTAURANT.menuFootnote} Tarifs relevés sur la carte officielle du
        restaurant.
      </p>
    </div>
  );
}
