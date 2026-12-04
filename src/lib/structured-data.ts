import { site } from "@/content/site";
import { siteUrl } from "@/lib/metadata";

type JsonLdData = Record<string, unknown>;

/**
 * Only the site itself is described. No stays, offers, ratings or
 * organisations are marked up, because none of those are real.
 */
export function buildWebsiteJsonLd(): JsonLdData | null {
  if (!siteUrl) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: `${siteUrl}/`,
    description: site.description,
    inLanguage: "en-GB",
  };
}
