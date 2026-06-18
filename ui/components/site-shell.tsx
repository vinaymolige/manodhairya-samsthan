"use client";

import type { Route } from "next";
import Link from "next/link";
import { Menu, MoonStar, SunMedium, PhoneCall } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Suspense, useState } from "react";
import { navItems, socialLinks } from "@/lib/data";
import { Button, Container, Card } from "@/components/ui";
import { AccessibilityToolbar } from "@/components/accessibility-toolbar";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "@/components/language-toggle";

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only z-[60] rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to main content
    </a>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
            M
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Manodhairya</p>
            <p className="text-sm text-muted-foreground">Samsthanam NGO</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                pathname === item.href && "bg-muted"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="outline" size="sm">
            <Link href="/donate">
              <PhoneCall className="h-4 w-4" /> Donate Now
            </Link>
          </Button>
          <Button type="button" variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
            <SunMedium className="h-5 w-5 dark:hidden" />
            <MoonStar className="hidden h-5 w-5 dark:block" />
          </Button>
          <Suspense fallback={<div className="h-10 w-24 rounded-full bg-muted" aria-hidden="true" />}>
            <LanguageToggle />
          </Suspense>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border lg:hidden"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </Container>

      {mobileOpen ? (
        <div className="border-t border-border bg-background lg:hidden">
          <Container className="grid gap-2 py-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-2xl px-4 py-3 text-sm font-medium hover:bg-muted" onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Button asChild variant="default" size="sm">
                <Link href="/donate">Donate</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/volunteer">Volunteer</Link>
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <Container className="grid gap-10 py-16 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-2xl font-semibold">Manodhairya Samsthanam</h2>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">
            Supporting blind and visually impaired students with accommodation, education, healthcare, mentorship, and joyful recreation.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-base font-semibold">Quick links</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {navItems.slice(0, 6).map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms of Use</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-base font-semibold">Social</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {socialLinks.map((link) => (
              <li key={link.label}><a href={link.href} target="_blank" rel="noreferrer">{link.label}</a></li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="pb-8 text-sm text-muted-foreground">
        <div className="flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Manodhairya Samsthanam. All rights reserved.</p>
          <p>Built for accessibility, transparency, and trust.</p>
        </div>
      </Container>
    </footer>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <div className="fixed inset-x-4 bottom-4 z-40 sm:inset-auto sm:right-4 sm:top-24 sm:w-[22rem]">
        <AccessibilityToolbar />
      </div>
      <main id="main-content" tabIndex={-1} className="outline-none">{children}</main>
      <SiteFooter />
    </>
  );
}

export function DashboardShell({ children, title }: { children: React.ReactNode; title: string }) {
  const pathname = usePathname();
  const adminNavItems: Array<{ label: string; href: Route }> = [
    { label: "Overview", href: "/admin" },
    { label: "Volunteers", href: "/admin/volunteers" },
    { label: "Donations", href: "/admin/donations" },
    { label: "Events", href: "/admin/events" },
    { label: "Campaigns", href: "/admin/campaigns" },
    { label: "Gallery", href: "/admin/gallery" },
    { label: "Certificates", href: "/admin/certificates" },
    { label: "Notifications", href: "/admin/notifications" },
    { label: "Reports", href: "/admin/reports" },
    { label: "Users", href: "/admin/users" },
    { label: "Settings", href: "/admin/settings" }
  ];
  return (
    <div className="min-h-screen bg-background">
      <Container className="py-8">
        <Card className="mb-6 border-primary/20 bg-primary/5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Admin dashboard</p>
              <h1 className="mt-2 text-3xl font-semibold">{title}</h1>
            </div>
            <div className="flex gap-2">
              <Button asChild variant="outline" size="sm"><Link href="/">Public site</Link></Button>
              <Button asChild variant="default" size="sm"><Link href="/admin/settings">Settings</Link></Button>
            </div>
          </div>
        </Card>
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="rounded-3xl border border-border bg-card p-4 shadow-soft">
            <nav aria-label="Dashboard navigation" className="grid gap-1 text-sm">
              {adminNavItems.map(({ label, href }) => (
                <Link key={href} href={href} className={cn("rounded-2xl px-3 py-2 hover:bg-muted", pathname === href ? "bg-muted font-medium" : "text-muted-foreground")}>{label}</Link>
              ))}
            </nav>
          </aside>
          <section className="space-y-6">{children}</section>
        </div>
      </Container>
    </div>
  );
}
