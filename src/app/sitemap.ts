import type { MetadataRoute } from "next";
import { GUIDES, SITE } from "@/lib/site";

// Add every new public page here, or to GUIDES
const PAGES = ["/", "/play", ...GUIDES.map(g => g.path), "/feedback", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(path => ({ url: new URL(path, SITE).href }));
}
