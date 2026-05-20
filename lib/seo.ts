import type { Metadata } from "next";

export const siteConfig = {
  name: "Manodhairya Samsthanam",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.org",
  description:
    "An accessibility-first NGO platform supporting blind and visually impaired students through accommodation, education, healthcare, mentorship, and recreation."
};

export function createMetadata({
  title,
  description,
  path,
  image = "/og-image.svg"
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
} = {}): Metadata {
  const absoluteUrl = path ? `${siteConfig.url}${path}` : siteConfig.url;
  const resolvedTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const resolvedDescription = description || siteConfig.description;

  return {
    metadataBase: new URL(siteConfig.url),
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: { canonical: absoluteUrl },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: absoluteUrl,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: resolvedTitle }],
      locale: "en_IN",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [image]
    }
  };
}

