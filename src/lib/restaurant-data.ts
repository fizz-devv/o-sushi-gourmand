export interface TimeSlot {
  open: string;
  close: string;
}

export interface DaySchedule {
  /** 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi */
  dayIndex: number;
  dayName: string;
  schemaDay: string;
  slots: TimeSlot[];
  display: string;
}

export interface MenuItem {
  name: string;
  price: string;
  detail?: string;
}

export interface MenuSection {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
}

export interface MenuTabGroup {
  id: string;
  label: string;
  sections: MenuSection[];
}

export interface NavItem {
  href: string;
  label: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://o-sushi-gourmand.vercel.app";

export const NAV_LINKS: NavItem[] = [
  { href: "/", label: "Accueil" },
  { href: "/carte", label: "La carte" },
  { href: "/traiteur", label: "Traiteur" },
  { href: "/contact", label: "Contact" },
];

export const RESTAURANT = {
  name: "O' Sushi Gourmand",
  tagline: "Des saveurs fraîches, une passion gourmande.",
  legalEntity: "SARL O SUSHI GOURMAND",
  manager: "Arthur Tronel-Peyroz",
  siren: "944 448 877",
  siret: "944 448 877 00018",
  foundingDate: "2025",
  address: {
    complement: "Le Maguelon — Bât A",
    street: "34 Place des Héros",
    postalCode: "34750",
    city: "Villeneuve-lès-Maguelone",
    department: "Hérault (34)",
    country: "France",
    countryCode: "FR",
    full: "34 Place des Héros, 34750 Villeneuve-lès-Maguelone",
  },
  geo: {
    latitude: 43.5326,
    longitude: 3.8617,
  },
  phone: {
    display: "06 89 17 71 81",
    href: "tel:+33689177181",
    e164: "+33689177181",
  },
  rating: {
    value: 4.5,
    display: "4,5",
    count: 136,
    sourceLabel: "Avis Google",
  },
  serviceModes: ["Sur place", "À emporter", "Livraison à domicile"],
  links: {
    googleMapsDirections:
      "https://www.google.com/maps/dir/?api=1&destination=34+Place+des+H%C3%A9ros%2C+34750+Villeneuve-l%C3%A8s-Maguelone%2C+France",
    googleMapsPlace:
      "https://www.google.com/maps/search/?api=1&query=O%27+Sushi+Gourmand+34+Place+des+H%C3%A9ros+34750+Villeneuve-l%C3%A8s-Maguelone",
    instagram: "https://www.instagram.com/osushigourmand/",
    instagramHandle: "@osushigourmand",
    facebook: "https://www.facebook.com/p/Osushi-Gourmand-61577993394948/",
  },
  communesDesservies: [
    "Villeneuve-lès-Maguelone (34750)",
    "Palavas-les-Flots",
    "Lattes",
    "Mireval",
    "Vic-la-Gardiole",
    "Saint-Jean-de-Védas",
    "Fabrègues",
    "Montpellier Sud",
  ],
  menuFootnote: "Sauces, gingembre et wasabi inclus.",
} as const;

export const OPENING_HOURS: DaySchedule[] = [
  {
    dayIndex: 1,
    dayName: "Lundi",
    schemaDay: "Monday",
    slots: [],
    display: "Fermé",
  },
  {
    dayIndex: 2,
    dayName: "Mardi",
    schemaDay: "Tuesday",
    slots: [
      { open: "11:30", close: "13:30" },
      { open: "18:30", close: "22:00" },
    ],
    display: "11h30 – 13h30 · 18h30 – 22h00",
  },
  {
    dayIndex: 3,
    dayName: "Mercredi",
    schemaDay: "Wednesday",
    slots: [
      { open: "11:30", close: "13:30" },
      { open: "18:30", close: "22:00" },
    ],
    display: "11h30 – 13h30 · 18h30 – 22h00",
  },
  {
    dayIndex: 4,
    dayName: "Jeudi",
    schemaDay: "Thursday",
    slots: [
      { open: "11:30", close: "13:30" },
      { open: "18:30", close: "22:00" },
    ],
    display: "11h30 – 13h30 · 18h30 – 22h00",
  },
  {
    dayIndex: 5,
    dayName: "Vendredi",
    schemaDay: "Friday",
    slots: [
      { open: "11:30", close: "13:30" },
      { open: "18:30", close: "22:00" },
    ],
    display: "11h30 – 13h30 · 18h30 – 22h00",
  },
  {
    dayIndex: 6,
    dayName: "Samedi",
    schemaDay: "Saturday",
    slots: [{ open: "18:30", close: "22:00" }],
    display: "18h30 – 22h00",
  },
  {
    dayIndex: 0,
    dayName: "Dimanche",
    schemaDay: "Sunday",
    slots: [{ open: "18:30", close: "22:00" }],
    display: "18h30 – 22h00",
  },
];

export const CATERING_PLATTERS: MenuItem[] = [
  {
    name: "Plateau Family — 42 pièces",
    price: "44,90 €",
    detail:
      "18 Makis assortis, 18 California assortis, 6 Salmon Rolls Saumon Fromage.",
  },
  {
    name: "Plateau Mix — 54 pièces",
    price: "50,00 €",
    detail:
      "18 Makis assortis (saumon, thon, crevette), 18 California Rolls assortis (saumon, poulet, végétarien), 18 pièces Tex-Mex assorties (8 tempuras de crevettes, 8 samoussas au choix, 2 portions de Curly Fries).",
  },
  {
    name: "Plateau XL — 60 pièces",
    price: "54,90 €",
    detail:
      "24 Makis assortis, 24 California assortis, 12 Rolls assortis (Salmon Rolls & Avocado Rolls).",
  },
  {
    name: "Plateau Tex-Mex Mix — 40 pièces",
    price: "40,00 €",
    detail:
      "8 Nems au choix, 8 Tempuras de crevettes, 8 Samoussas au choix, 8 Tenders, 8 Pinces de crabe, 6 Beignets de calamars, 2 portions de Curly Fries.",
  },
];

export const MENU_TABS: MenuTabGroup[] = [
  {
    id: "plateaux",
    label: "Plateaux",
    sections: [
      {
        id: "plateaux-solo-duo",
        title: "Plateaux Solo & Duo",
        note: "Disponibles sur place, à emporter et en livraison",
        items: [
          {
            name: "Plateau Solo Classique (18 pièces)",
            price: "14,90 €",
            detail:
              "6 Makis Saumon, 6 California Saumon Avocat Fromage, 6 California Concombre Tomates séchées Fromage",
          },
          {
            name: "Plateau Solo Premium (18 pièces)",
            price: "18,90 €",
            detail:
              "6 Makis Saumon Fromage, 6 California Thon cuit Mayo Spicy, 6 Salmon Rolls Saumon Fromage",
          },
          {
            name: "Plateau Duo Découverte (36 pièces)",
            price: "28,90 €",
            detail:
              "12 Makis (Saumon & Thon), 12 California Saumon Avocat Fromage, 12 California Concombre Tomates séchées Fromage",
          },
          {
            name: "Plateau Duo Gourmand (36 pièces)",
            price: "32,90 €",
            detail:
              "12 Makis (Saumon & Crevette), 12 California Poulet frit Oignons caramélisés Fromage, 6 Salmon Rolls Saumon Fromage, 6 Avocado Rolls Poulet Mayo Spicy",
          },
        ],
      },
      {
        id: "plateaux-partage",
        title: "Grands Plateaux à partager",
        note: "Composition à la demande également disponible",
        items: CATERING_PLATTERS,
      },
    ],
  },
  {
    id: "sushis-makis",
    label: "Sushis & Makis",
    sections: [
      {
        id: "sushis",
        title: "Sushis (×2)",
        items: [
          { name: "Thon", price: "4,80 €" },
          { name: "Saumon", price: "4,80 €" },
          { name: "Crevette", price: "4,80 €" },
        ],
      },
      {
        id: "makis",
        title: "Makis (×6)",
        items: [
          { name: "Concombre", price: "5,20 €", detail: "Classique" },
          { name: "Fromage", price: "5,20 €", detail: "Classique" },
          { name: "Avocat", price: "5,20 €", detail: "Classique" },
          { name: "Crevette ciboulette", price: "6,00 €", detail: "Spécialité" },
          { name: "Thon cuit", price: "6,20 €", detail: "Spécialité" },
          { name: "Saumon fromage", price: "6,20 €", detail: "Gourmand" },
          {
            name: "Thon cuit mayo spicy",
            price: "6,40 €",
            detail: "Gourmand",
          },
        ],
      },
      {
        id: "sashimi-chirashi",
        title: "Sashimi & Chirashi",
        items: [
          { name: "Sashimi Saumon", price: "10,00 €" },
          { name: "Sashimi Thon", price: "10,00 €" },
          { name: "Sashimi Mixte", price: "12,00 €" },
          { name: "Chirashi Saumon", price: "15,50 €" },
          { name: "Chirashi Thon", price: "15,50 €" },
          { name: "Chirashi Mixte", price: "17,00 €" },
        ],
      },
    ],
  },
  {
    id: "rolls",
    label: "Rolls",
    sections: [
      {
        id: "california",
        title: "California Rolls (×6)",
        items: [
          { name: "Concombre, tomates séchées, fromage", price: "6,00 €" },
          { name: "Saumon, avocat, fromage", price: "6,30 €" },
          { name: "Thon cuit, mayo spicy", price: "6,40 €" },
          { name: "Crevette, mangue, coriandre", price: "6,90 €" },
          { name: "Tempura crevette, mayo spicy", price: "7,10 €" },
          {
            name: "Poulet frit, oignons caramélisés, fromage",
            price: "7,50 €",
          },
        ],
      },
      {
        id: "salmon-spring",
        title: "Salmon Rolls & Spring Rolls (×6)",
        items: [
          { name: "Salmon Roll — Saumon, fromage", price: "8,20 €" },
          {
            name: "Salmon Roll — Saumon tataki, tempura, fromage",
            price: "8,60 €",
          },
          { name: "Spring Roll — Saumon, menthe, fromage", price: "7,60 €" },
          { name: "Spring Roll — Crevette, menthe & fromage", price: "7,90 €" },
          { name: "Spring Roll — Thon cuit, mayo, avocat", price: "8,00 €" },
        ],
      },
      {
        id: "avocado-rolls",
        title: "Avocado Rolls (×6)",
        items: [
          { name: "Tempura de crevette, mayo spicy, avocat", price: "7,80 €" },
          { name: "Poulet, mayo spicy, avocat", price: "7,90 €" },
          { name: "Thon cuit, mayo spicy, avocat", price: "7,90 €" },
          { name: "Saumon, fromage, avocat", price: "8,00 €" },
        ],
      },
    ],
  },
  {
    id: "bowls-poke",
    label: "Poke, Tartares & Bowls",
    sections: [
      {
        id: "poke",
        title: "Poke Bowls",
        note: "Riz vinaigré, avocat, mangue, chou, carotte & concombre",
        items: [
          { name: "Poke Saumon", price: "11,90 €" },
          { name: "Poke Poulet", price: "11,90 €" },
          { name: "Poke Crevette", price: "11,90 €" },
          { name: "Poke Thon", price: "12,90 €" },
        ],
      },
      {
        id: "tartares",
        title: "Nos Tartares",
        note: "Servis sur base de riz vinaigré",
        items: [
          { name: "Tartare Saumon avocat", price: "13,90 €" },
          { name: "Tartare Saumon mangue", price: "13,90 €" },
          { name: "Tartare Thon, avocat", price: "14,90 €" },
          { name: "Tartare Thon, mangue", price: "14,90 €" },
        ],
      },
      {
        id: "bowls-crousty",
        title: "Nos Bowls Crousty",
        note: "Boisson incluse · Supplément Tempura, Tenders, Cordon Bleu ou Chèvre : +2,00 €",
        items: [
          { name: "Bowl Crousty Tenders", price: "10,00 €" },
          { name: "Bowl Crousty Chèvre Miel (Végé)", price: "10,00 €" },
          { name: "Bowl Crousty Tempura", price: "10,00 €" },
          { name: "Bowl Crousty Poulet Curry", price: "10,00 €" },
          { name: "Bowl Crousty Cordon Bleu", price: "10,00 €" },
        ],
      },
    ],
  },
  {
    id: "woks-chauds",
    label: "Woks & Brochettes",
    sections: [
      {
        id: "woks",
        title: "Nos Woks",
        note: "Nouilles sautées, légumes, sauce wok maison · Version Spicy sur demande",
        items: [
          {
            name: "Wok Végétarien",
            price: "10,00 €",
            detail: "Légumes & nouilles sautées",
          },
          {
            name: "Wok Poulet",
            price: "11,90 €",
            detail: "Poulet croustillant épicé, légumes & nouilles sautées",
          },
          {
            name: "Wok Crevettes",
            price: "11,90 €",
            detail: "Crevettes, légumes & nouilles sautées",
          },
          {
            name: "Wok Bœuf",
            price: "11,90 €",
            detail: "Bœuf émincé, légumes & nouilles sautées",
          },
        ],
      },
      {
        id: "brochettes",
        title: "Brochettes (×2)",
        items: [
          { name: "Brochettes de crevettes", price: "5,00 €" },
          { name: "Yakitori poulet", price: "5,90 €" },
          { name: "Yakitori bœuf fromage", price: "6,00 €" },
        ],
      },
    ],
  },
  {
    id: "snacks-boissons",
    label: "Snacks & Boissons",
    sections: [
      {
        id: "nems-snacks",
        title: "Nems, Samoussas & Snacks",
        items: [
          {
            name: "Nems (poulet, crevettes ou légumes)",
            price: "3,00 € / 5,00 €",
            detail: "×2 ou ×4 pièces",
          },
          {
            name: "Samoussas (bœuf, poulet ou légumes)",
            price: "4,00 € / 7,00 €",
            detail: "×3 ou ×6 pièces",
          },
          { name: "Tenders (×2 / ×4)", price: "4,00 € / 7,50 €" },
          { name: "Tempuras de crevettes (×3 / ×6)", price: "4,00 € / 7,00 €" },
          { name: "Pinces de crabe (×2 / ×4)", price: "4,00 € / 7,00 €" },
          { name: "Beignets de calamars (×3 / ×6)", price: "4,50 € / 7,50 €" },
        ],
      },
      {
        id: "accompagnements-boissons",
        title: "Accompagnements, Boissons & Desserts",
        items: [
          { name: "Riz nature / Riz vinaigré", price: "3,00 €" },
          { name: "Curly fries", price: "3,00 €" },
          { name: "Salade de chou", price: "3,50 €" },
          { name: "Bouteille d'eau 50 cl", price: "1,00 €" },
          { name: "Sodas 33 cl", price: "2,00 €" },
          {
            name: "Desserts du moment",
            price: "Au comptoir",
            detail: "Mochis, Tiramisu, Mousse au chocolat (selon disponibilités)",
          },
        ],
      },
    ],
  },
];

export function buildRestaurantJsonLd() {
  const openingHoursSpecification = OPENING_HOURS.flatMap((day) =>
    day.slots.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day.schemaDay}`,
      opens: slot.open,
      closes: slot.close,
    }))
  );

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    name: RESTAURANT.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-o-sushi-gourmand.png`,
    image: [
      `${SITE_URL}/images/traiteur-box-rolls-fleurs.jpg`,
      `${SITE_URL}/images/traiteur-buffet-complet.jpg`,
      `${SITE_URL}/images/chef-arthur-cuisine.jpg`,
      `${SITE_URL}/images/salle.avif`,
    ],
    telephone: RESTAURANT.phone.e164,
    priceRange: "€€",
    servesCuisine: ["Japonaise", "Sushi", "Poke Bowl", "Wok", "Traiteur"],
    description:
      "O' Sushi Gourmand à Villeneuve-lès-Maguelone (34750) : sushis, makis, rolls, poke bowls, woks, grands plateaux à partager et box traiteur événementielles sur mesure. Sur place, à emporter et livraison.",
    hasMenu: `${SITE_URL}/carte`,
    acceptsReservations: "True",
    address: {
      "@type": "PostalAddress",
      streetAddress: RESTAURANT.address.street,
      postalCode: RESTAURANT.address.postalCode,
      addressLocality: RESTAURANT.address.city,
      addressRegion: "Occitanie",
      addressCountry: RESTAURANT.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESTAURANT.geo.latitude,
      longitude: RESTAURANT.geo.longitude,
    },
    openingHoursSpecification,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RESTAURANT.rating.value,
      reviewCount: RESTAURANT.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    areaServed: RESTAURANT.communesDesservies.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    sameAs: [RESTAURANT.links.instagram, RESTAURANT.links.facebook],
  };
}
