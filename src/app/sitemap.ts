import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/restaurant-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/carte", "/traiteur", "/contact", "/mentions-legales"];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "/carte" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/carte" || route === "/traiteur" ? 0.9 : 0.7,
  }));
}
