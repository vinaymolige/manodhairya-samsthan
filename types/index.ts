import type { Route } from "next";

export type Locale = "en" | "te" | "hi";

export type NavItem = {
  label: string;
  href: Route;
};

export type EventCategory =
  | "Education"
  | "Healthcare"
  | "Sports"
  | "Cultural activities"
  | "Fun activities"
  | "Workshops";

export type SiteStat = {
  label: string;
  value: number;
  suffix?: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export type Story = {
  slug: string;
  title: string;
  summary: string;
  author: string;
  publishedAt: string;
};

export type Event = {
  slug: string;
  title: string;
  category: EventCategory;
  date: string;
  location: string;
  featured?: boolean;
  description: string;
};

export type Campaign = {
  slug: string;
  title: string;
  target: number;
  raised: number;
  impact: string;
};
