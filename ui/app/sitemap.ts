import type { MetadataRoute } from "next";
import { campaigns, events, stories } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.org";
  const routes = ["", "/about", "/events", "/activity", "/gallery", "/volunteer", "/donate", "/sponsor", "/stories", "/health", "/contact", "/privacy", "/terms"];
  return [
    ...routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() })),
    ...events.map((event) => ({ url: `${base}/events/${event.slug}`, lastModified: new Date(event.date) })),
    ...stories.map((story) => ({ url: `${base}/stories/${story.slug}`, lastModified: new Date(story.publishedAt) })),
    ...campaigns.map((campaign) => ({ url: `${base}/donate#${campaign.slug}`, lastModified: new Date() }))
  ];
}

