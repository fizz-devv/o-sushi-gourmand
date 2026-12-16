"use client";

import { useState } from "react";
import { MENU_TABS, RESTAURANT } from "@/lib/restaurant-data";

export function InteractiveMenu() {
  const [activeTabId, setActiveTabId] = useState(MENU_TABS[0].id);
  const currentTab =
    MENU_TABS.find((t) => t.id === activeTabId) ?? MENU_TABS[0];

  return (
    <div>
      {/* Onglets de catégories — navigation légère sans scroll interminable */}
      <div
        role="tablist"
        aria-label="Catégories de la carte"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-2"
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
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-sumi bg-sumi text-washi"
                  : "border-hairline bg-washi text-ishi hover:border-sumi/40 hover:text-sumi"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Sections de la catégorie sélectionnée */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {currentTab.sections.map((section) => (
          <article
            key={section.id}
            className="rounded-2xl border border-hairline bg-washi p-6 sm:p-7"
          >
            <div className="border-b border-hairline pb-4">
              <h2 className="font-serif text-2xl font-medium text-sumi sm:text-3xl">
                {section.title}
              </h2>
              {section.note && (
                <p className="mt-1 text-xs text-muted">{section.note}</p>
              )}
            </div>

            <ul className="mt-4 divide-y divide-hairline/70">
              {section.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-sumi">{item.name}</p>
                    {item.detail && (
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 font-serif text-lg font-semibold tabular-nums text-vermilion-dark">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-5 text-xs text-muted">
        {RESTAURANT.menuFootnote} Tarifs relevés sur la carte officielle du
        restaurant.
      </p>
    </div>
  );
}
