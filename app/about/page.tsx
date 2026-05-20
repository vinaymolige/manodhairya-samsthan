import { CalendarDays, Users, HeartHandshake, Eye } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Card, Container, SectionHeading } from "@/components/ui";

export const metadata = createMetadata({ title: "About", path: "/about" });

const timeline = [
  { year: "2014", title: "Community outreach begins", description: "The organization starts with local support for students and families." },
  { year: "2018", title: "Hostel and education support grows", description: "Accommodation, tuition, and care services expand steadily." },
  { year: "2022", title: "Healthcare and mentorship programs added", description: "Medical camps, counseling, and career guidance become core services." },
  { year: "2026", title: "Digital platform launched", description: "A secure, accessible platform brings transparency and reach to the work." }
];

const team = [
  { name: "Dr. A. Priya", role: "Founder & Director" },
  { name: "Mr. S. Kiran", role: "Program Lead" },
  { name: "Ms. Latha", role: "Volunteer Coordinator" },
  { name: "Mr. Anil", role: "Operations & Accounts" }
];

export default function AboutPage() {
  return (
    <Container className="py-16 space-y-16">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <SectionHeading eyebrow="About us" title="Our mission, vision, and accessibility commitment" description="We create opportunities for blind and visually impaired students to study safely, live with dignity, and participate fully in community life." />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [HeartHandshake, "Mission", "Provide dependable education, accommodation, healthcare, and mentorship."],
              [Eye, "Vision", "A world where vision impairment never limits opportunity or independence."],
              [Users, "Community", "Work with families, donors, volunteers, and local supporters."],
              [CalendarDays, "Impact", "Use transparent systems to track programs and outcomes."]
            ].map(([Icon, label, text]) => (
              <Card key={label as string} className="space-y-3">
                <Icon className="h-6 w-6 text-primary" />
                <h2 className="text-xl font-semibold">{label as string}</h2>
                <p className="text-sm leading-7 text-muted-foreground">{text as string}</p>
              </Card>
            ))}
          </div>
        </div>
        <Card className="space-y-4">
          <h2 className="text-2xl font-semibold">Accessibility commitment</h2>
          <ul className="space-y-3 text-sm leading-7 text-muted-foreground">
            <li>• Semantic HTML and landmark regions everywhere.</li>
            <li>• Keyboard navigation and visible focus states.</li>
            <li>• Screen reader labels, descriptive text, and skip links.</li>
            <li>• High contrast, large text support, and reduced motion controls.</li>
            <li>• Forms and dialogs designed with WCAG 2.2 AA in mind.</li>
          </ul>
        </Card>
      </section>

      <section className="space-y-6">
        <SectionHeading eyebrow="History" title="Our journey" description="A simple timeline that shows how community support grew into a structured, modern NGO platform." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {timeline.map((item) => (
            <Card key={item.year} className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{item.year}</p>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading eyebrow="Team" title="People who make the mission possible" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {team.map((member) => (
            <Card key={member.name} className="space-y-2">
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </Card>
          ))}
        </div>
      </section>
    </Container>
  );
}

