import { createMetadata } from "@/lib/seo";
import { CTASection, CampaignSection, EventsSection, FeatureSection, HeroSection, StatsSection, StorySection, TestimonialSection, TrustStrip } from "@/components/marketing";

export const metadata = createMetadata({ title: "Home", path: "/" });

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeatureSection />
      <CampaignSection heading="Where your support creates the greatest impact" />
      <EventsSection />
      <StorySection />
      <TestimonialSection />
      <TrustStrip />
      <CTASection />
    </>
  );
}

