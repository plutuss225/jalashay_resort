import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://jalashayresort.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/gallery", "/jal_kunj", "/jal_vatika", "/jal_niwas", "/jal_vihar"];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
