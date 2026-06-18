import { CalendarDays, Users, HeartHandshake, Award, MapPin, Mail, Phone } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Card, Container, SectionHeading, Button } from "@/components/ui";
import { organizationInfo, achievements, ongoingProjects, futureAims } from "@/lib/data";
import Link from "next/link";

export const metadata = createMetadata({ title: "About", path: "/about" });

export default function AboutPage() {
  return (
    <Container className="py-16 space-y-16">
      {/* Header Section */}
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="About Us"
            title={organizationInfo.vision}
            description={`Established on ${new Date(organizationInfo.foundedDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}, Manodhairya Samsthan (Registration No. ${organizationInfo.registrationNo}) is dedicated to empowering visually impaired individuals through education, accommodation, healthcare, and holistic development.`}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [HeartHandshake, "Mission", "Provide free accommodation, government job training, healthcare, and mentorship to visually impaired students."],
              [Award, "Achievement", "7 students placed in central government jobs with successful career advancement."],
              [Users, "Community", "Currently supporting 30+ visually impaired residents with comprehensive services."],
              [CalendarDays, "Impact", "Multiple ongoing projects including job training, blood donation, and community health services."]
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
          <h2 className="text-2xl font-semibold">Contact Information</h2>
          <div className="space-y-4 text-sm">
            <div className="flex gap-3">
              <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Founder & President</p>
                <p className="text-muted-foreground">Chandu Saayi</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-muted-foreground">{organizationInfo.contacts.founder}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-muted-foreground">{organizationInfo.contacts.email}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Address</p>
                <p className="text-muted-foreground text-xs">{organizationInfo.address}</p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Leadership Section */}
      <section className="space-y-6">
        <SectionHeading eyebrow="Leadership" title="Meet Our Team" description="Dedicated individuals working to transform the lives of visually impaired students." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {organizationInfo.leadership.map((member) => (
            <Card key={member.name} className="space-y-2">
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="space-y-6">
        <SectionHeading eyebrow="Success Stories" title="Our Achievements" description="Real transformations: Students who cracked government exams, advanced in careers, and found independence." />
        <div className="grid gap-4 md:grid-cols-2">
          {achievements.map((achievement) => (
            <Card key={achievement.name} className="space-y-3">
              <h3 className="text-lg font-semibold">{achievement.name}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{achievement.achievement}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Ongoing Projects Section */}
      <section className="space-y-6">
        <SectionHeading eyebrow="Programs" title="Ongoing Projects" description="Multiple initiatives creating measurable impact in the lives of visually impaired individuals." />
        <div className="grid gap-4 md:grid-cols-2">
          {ongoingProjects.map((project) => (
            <Card key={project.name} className="space-y-3">
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{project.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Future Aims Section */}
      <section className="space-y-6">
        <SectionHeading eyebrow="Vision" title="Our Future Goals" description="Ambitious targets to scale impact and create lasting change for visually impaired students." />
        <div className="space-y-3">
          {futureAims.map((aim, idx) => (
            <Card key={idx} className="p-4">
              <p className="text-base leading-7">✓ {aim}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Certifications Section */}
      <section className="space-y-6">
        <SectionHeading eyebrow="Credentials" title="Certifications & Registrations" description="We maintain full transparency and regulatory compliance with all required certifications." />
        <div className="grid gap-3 md:grid-cols-2">
          {organizationInfo.certifications.map((cert) => (
            <Card key={cert} className="p-4 flex items-center gap-3">
              <Award className="h-5 w-5 text-primary flex-shrink-0" />
              <p className="text-sm">{cert}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="space-y-6 text-center">
        <SectionHeading
          eyebrow="Get Involved"
          title="Be Part of Our Mission"
          description="Whether you want to volunteer, learn more, or collaborate with us, we'd love to hear from you."
        />
        <div className="flex gap-4 justify-center flex-wrap">
          <Button asChild size="lg"><Link href="/volunteer">Volunteer With Us</Link></Button>
          <Button asChild size="lg" variant="outline"><Link href="/contact">Contact Us</Link></Button>
        </div>
      </section>
    </Container>
  );
}
