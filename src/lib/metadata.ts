import type { Metadata } from "next";
import { site } from "@/content/site";

const TITLE = "DarStay — Characterful stays in the Mediterranean";
const SOCIAL_IMAGE = {
  url: "/images/og/darstay-og.jpg",
  width: 1200,
  height: 630,
  alt: "DarStay — Find a place that feels like yours.",
};

function resolveSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!raw) {
    return null;
  }

  try {
    const url = new URL(raw);

    if (url.protocol !== "https:") {
      console.warn(
        "NEXT_PUBLIC_SITE_URL must be an HTTPS origin; metadata URLs are disabled.",
      );
      return null;
    }

    return url.origin;
  } catch {
    console.warn(
      "NEXT_PUBLIC_SITE_URL is not a valid URL; metadata URLs are disabled.",
    );
    return null;
  }
}

/**
 * Absolute URLs are only published when a confirmed HTTPS host exists.
 * Without one, canonical, sitemap entries and social image URLs are omitted
 * rather than pointing at localhost or a placeholder.
 */
export const siteUrl = resolveSiteUrl();

export function buildMetadata(): Metadata {
  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title: { absolute: TITLE },
    description: site.description,
    applicationName: site.name,
    ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
    openGraph: {
      type: "website",
      siteName: site.name,
      title: TITLE,
      description: site.description,
      ...(siteUrl
        ? {
            url: `${siteUrl}/`,
            locale: site.locale,
            images: [SOCIAL_IMAGE],
          }
        : {}),
    },
    twitter: {
      card: siteUrl ? "summary_large_image" : "summary",
      title: TITLE,
      description: site.description,
      ...(siteUrl ? { images: [SOCIAL_IMAGE] } : {}),
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
