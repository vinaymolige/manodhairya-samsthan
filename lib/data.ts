import { formatCurrency } from "@/lib/utils";
import type { Campaign, Event, NavItem, SiteStat, Story, Testimonial } from "@/types";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Activity", href: "/activity" },
  { label: "Gallery", href: "/gallery" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Donate", href: "/donate" },
  { label: "Stories", href: "/stories" },
  { label: "Health", href: "/health" },
  { label: "Contact", href: "/contact" }
];

export const stats: SiteStat[] = [
  { label: "Students supported", value: 320, suffix: "+" },
  { label: "Volunteers onboarded", value: 180, suffix: "+" },
  { label: "Donations processed", value: 1240, suffix: "+" },
  { label: "Annual impact score", value: 98, suffix: "%" }
];

export const campaigns: Campaign[] = [
  {
    slug: "sponsor-a-student",
    title: "Sponsor a Student",
    target: 1200000,
    raised: 840000,
    impact: "Covers education, hostel accommodation, assistive devices, and nutrition."
  },
  {
    slug: "health-support-fund",
    title: "Health Support Fund",
    target: 500000,
    raised: 320000,
    impact: "Supports camps, emergency care, and regular checkups for students."
  },
  {
    slug: "braille-and-tech",
    title: "Braille Books & Assistive Tech",
    target: 350000,
    raised: 210000,
    impact: "Provides braille material, readers, and adaptive technologies."
  }
];

export const events: Event[] = [
  {
    slug: "annual-sports-day-2026",
    title: "Annual Sports Day",
    category: "Sports",
    date: "2026-06-12",
    location: "Main Campus, Hyderabad",
    featured: true,
    description: "A joyful sports day celebrating inclusion, confidence, and teamwork."
  },
  {
    slug: "braille-workshop-june",
    title: "Braille Reading Workshop",
    category: "Education",
    date: "2026-06-18",
    location: "Learning Center",
    description: "Hands-on learning session for students and volunteers."
  },
  {
    slug: "health-camp-july",
    title: "Community Health Camp",
    category: "Healthcare",
    date: "2026-07-02",
    location: "Hostel Block A",
    description: "Free eye, dental, and general health screening for students."
  }
];

export const stories: Story[] = [
  {
    slug: "lakshmi-found-her-voice",
    title: "Lakshmi Found Her Voice",
    summary: "A student story about mentorship, confidence, and academic success.",
    author: "Team Manodhairya",
    publishedAt: "2026-05-08"
  },
  {
    slug: "rahul-turned-practice-into-progress",
    title: "Rahul Turned Practice Into Progress",
    summary: "How assistive learning and volunteer support changed his journey.",
    author: "Program Office",
    publishedAt: "2026-04-22"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Anitha",
    role: "Volunteer Teacher",
    quote: "The accessibility-first approach here makes it a joy to contribute and teach effectively."
  },
  {
    name: "Ramesh",
    role: "Monthly Donor",
    quote: "I can clearly see how my support improves the daily life and future of each student."
  },
  {
    name: "Sujatha",
    role: "Parent",
    quote: "The accommodation, guidance, and healthcare support brought peace to our family."
  }
];

export const features = [
  "Accessible accommodation",
  "Inclusive education support",
  "Healthcare and emergency care",
  "Mentorship and life skills",
  "Recreation and sports",
  "Transparent donor reporting"
];

export const programHighlights = [
  {
    title: "Education",
    description: "Classroom support, tutoring, braille learning, and exam readiness."
  },
  {
    title: "Accommodation",
    description: "Safe hostel spaces with accessible navigation and structured daily support."
  },
  {
    title: "Healthcare",
    description: "Medical camps, referrals, medicines, and health awareness sessions."
  },
  {
    title: "Mentorship",
    description: "Career guidance, emotional support, and volunteer-led engagement."
  }
];

export const volunteerCategories = [
  "Teaching",
  "Reading assistance",
  "Event volunteer",
  "Medical support",
  "Fundraising",
  "Transport assistance"
];

export const donationTiers = [
  { name: "Monthly", amount: 1000 },
  { name: "Quarterly", amount: 3000 },
  { name: "Yearly", amount: 12000 }
];

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "YouTube", href: "https://youtube.com" },
  { label: "X / Twitter", href: "https://x.com" }
];

export const quickFacts = [
  "WCAG-friendly interaction patterns",
  "Supabase-powered secure backend",
  "Razorpay donation integration ready",
  "Mobile-first responsive layouts",
  "SEO, sitemap, and structured data included"
];

export const donationStats = {
  totalRaised: formatCurrency(2470000),
  monthlyRecurring: formatCurrency(184000),
  anonymousDonors: 56
};
