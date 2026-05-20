"use client";

import type { Route } from "next";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, HeartHandshake, Images, Megaphone, ShieldCheck, Sparkles, Users } from "lucide-react";
import { campaigns, events, features, programHighlights, stats, stories, testimonials } from "@/lib/data";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { Badge, Button, Card, Container, SectionHeading } from "@/components/ui";
import type { Campaign, Event, Story, Testimonial } from "@/types";

const fade = { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export function HeroSection() {
  return (
    <section className="border-b border-border bg-gradient-to-b from-primary/10 via-background to-background">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <motion.div {...fade} transition={{ duration: 0.5 }} className="space-y-6">
          <Badge className="bg-primary/10 text-primary">Accessibility-first NGO platform</Badge>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
            A warm, transparent home for blind and visually impaired students to learn, grow, and thrive.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Manodhairya Samsthanam supports accommodation, education, healthcare, mentorship, and joyful recreation through a secure and accessible digital platform.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/donate">Donate now <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="outline" size="lg"><Link href="/volunteer">Become a volunteer</Link></Button>
            <Button asChild variant="secondary" size="lg"><Link href="/sponsor">Sponsor a student</Link></Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3" aria-label="Quick facts">
            {[
              "Keyboard friendly",
              "Screen reader ready",
              "Donation-ready"
            ].map((item) => (
              <Card key={item} className="p-4">
                <p className="text-sm font-medium text-foreground">{item}</p>
              </Card>
            ))}
          </div>
        </motion.div>
        <motion.div {...fade} transition={{ duration: 0.6 }} className="relative">
          <Card className="h-full overflow-hidden bg-[radial-gradient(circle_at_top_right,_rgba(15,118,110,0.16),_transparent_40%),linear-gradient(to_bottom_right,_rgba(255,255,255,0.9),_rgba(255,255,255,0.72))] p-0 dark:bg-[radial-gradient(circle_at_top_right,_rgba(20,184,166,0.16),_transparent_40%),linear-gradient(to_bottom_right,_rgba(15,23,42,0.98),_rgba(15,23,42,0.84))]">
            <div className="grid h-full gap-4 p-6 sm:p-8">
              <div className="rounded-3xl bg-background/80 p-5 shadow-soft">
                <p className="text-sm font-medium text-muted-foreground">Impact at a glance</p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-3xl font-semibold text-foreground">{formatNumber(stat.value)}{stat.suffix || ""}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-primary p-5 text-primary-foreground shadow-soft">
                  <HeartHandshake className="h-6 w-6" />
                  <p className="mt-4 text-lg font-semibold">Sponsor a student</p>
                  <p className="mt-2 text-sm/6 opacity-90">Cover education, meals, accommodation, and healthcare in one monthly commitment.</p>
                </div>
                <div className="rounded-3xl bg-secondary p-5 text-secondary-foreground shadow-soft">
                  <ShieldCheck className="h-6 w-6" />
                  <p className="mt-4 text-lg font-semibold">Trusted by families</p>
                  <p className="mt-2 text-sm/6 opacity-90">Every contribution is tracked with receipts, reports, and donor-friendly transparency.</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}

export function StatsSection() {
  return (
    <section className="py-16">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <p className="text-4xl font-semibold text-primary">{formatNumber(stat.value)}{stat.suffix || ""}</p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FeatureSection() {
  return (
    <section className="py-16">
      <Container className="space-y-10">
        <SectionHeading eyebrow="Mission" title="Built for dignity, independence, and opportunity" description="We design programs that make daily life easier and help students move confidently toward education and employment." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature} className="flex items-start gap-4">
              <Sparkles className="mt-1 h-5 w-5 text-primary" />
              <p className="text-base leading-7">{feature}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProgramSection() {
  return (
    <section className="py-16">
      <Container className="space-y-10">
        <SectionHeading eyebrow="Programs" title="Support across the whole student journey" description="Our platform showcases each service area clearly so donors, volunteers, and families can understand the real impact." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {programHighlights.map((item) => (
            <Card key={item.title} className="space-y-3">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CampaignSection({ heading = "Campaigns" }: { heading?: string }) {
  return (
    <section className="py-16">
      <Container className="space-y-10">
        <SectionHeading eyebrow="Giving" title={heading} description="Clear progress bars and meaningful context help donors understand where funds go and what they enable." />
        <div className="grid gap-4 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.slug} campaign={campaign} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function CampaignCard({ campaign }: { campaign: Campaign }) {
  const progress = Math.min(100, Math.round((campaign.raised / campaign.target) * 100));
  return (
    <Card className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">{campaign.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{campaign.impact}</p>
        </div>
        <Badge>{progress}%</Badge>
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
          <span>{formatCurrency(campaign.raised)}</span>
          <span>{formatCurrency(campaign.target)}</span>
        </div>
        <div className="h-3 rounded-full bg-muted" aria-hidden="true">
          <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <Button asChild variant="outline" className="w-full"><Link href={{ pathname: "/sponsor", hash: campaign.slug }}>Support this campaign</Link></Button>
    </Card>
  );
}

export function EventsSection() {
  return (
    <section className="py-16">
      <Container className="space-y-10">
        <SectionHeading eyebrow="Community" title="Upcoming events" description="Educational workshops, healthcare camps, sports, cultural programs, and fun activities are central to student growth." />
        <div className="grid gap-4 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function EventCard({ event }: { event: Event }) {
  return (
    <Card className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Badge className="bg-muted">{event.category}</Badge>
          <h3 className="mt-3 text-xl font-semibold">{event.title}</h3>
        </div>
        {event.featured ? <Badge className="bg-primary/10 text-primary">Featured</Badge> : null}
      </div>
      <p className="text-sm leading-7 text-muted-foreground">{event.description}</p>
      <div className="space-y-1 text-sm text-muted-foreground">
        <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> {event.date}</p>
        <p>{event.location}</p>
      </div>
      <Button asChild variant="outline" className="w-full"><Link href={`/events/${event.slug}` as Route}>View details</Link></Button>
    </Card>
  );
}

export function StorySection() {
  return (
    <section className="py-16">
      <Container className="space-y-10">
        <SectionHeading eyebrow="Stories" title="Student success stories that show measurable change" description="Real journeys build emotional connection and accountability for supporters and families alike." />
        <div className="grid gap-4 lg:grid-cols-2">
          {stories.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function StoryCard({ story }: { story: Story }) {
  return (
    <Card className="space-y-4">
      <p className="text-sm uppercase tracking-[0.2em] text-primary">Student story</p>
      <h3 className="text-2xl font-semibold">{story.title}</h3>
      <p className="text-sm leading-7 text-muted-foreground">{story.summary}</p>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{story.author}</span>
        <span>{story.publishedAt}</span>
      </div>
      <Button asChild variant="outline"><Link href={`/stories/${story.slug}` as Route}>Read more</Link></Button>
    </Card>
  );
}

export function TestimonialSection() {
  return (
    <section className="py-16">
      <Container className="space-y-10">
        <SectionHeading eyebrow="Trust" title="Testimonials" description="Families, volunteers, and donors consistently value the humane approach and visible impact." />
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="space-y-4">
      <p className="text-base leading-7">“{testimonial.quote}”</p>
      <div>
        <p className="font-semibold">{testimonial.name}</p>
        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
      </div>
    </Card>
  );
}

export function CTASection() {
  return (
    <section className="py-16">
      <Container>
        <Card className="grid gap-6 bg-primary text-primary-foreground lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] opacity-90">Take action</p>
            <h2 className="mt-3 text-3xl font-semibold">Volunteer, donate, or sponsor a student today.</h2>
            <p className="mt-4 max-w-2xl text-primary-foreground/85">Every contribution creates access, confidence, and long-term opportunity for students who deserve it.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="secondary"><Link href="/volunteer">Volunteer</Link></Button>
            <Button asChild variant="outline"><Link href="/donate">Donate</Link></Button>
          </div>
        </Card>
      </Container>
    </section>
  );
}

export function TrustStrip() {
  return (
    <section className="py-8">
      <Container>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Secure by design", ShieldCheck],
            ["Human-centered", HeartHandshake],
            ["Community-first", Users],
            ["Media-ready", Images],
            ["Events and updates", Megaphone]
          ].map(([label, Icon]) => (
            <Card key={label as string} className="flex items-center gap-3 p-4">
              <Icon className="h-5 w-5 text-primary" />
              <p className="text-sm font-medium">{label as string}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

