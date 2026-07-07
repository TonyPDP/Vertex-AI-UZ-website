import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

const PATHS = ["", "/about", "/services", "/case-studies", "/pricing", "/contact", "/book"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((p) => [
    { url: `${SITE.url}${p || "/"}`, priority: p === "" ? 1 : 0.8 },
    { url: `${SITE.url}/en${p}`, priority: 0.7 },
    { url: `${SITE.url}/ru${p}`, priority: 0.7 },
  ]);
}
