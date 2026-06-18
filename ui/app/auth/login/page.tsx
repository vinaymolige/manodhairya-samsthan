import { createMetadata } from "@/lib/seo";
import { Container, SectionHeading } from "@/components/ui";
import { LoginForm } from "@/components/login-form";

export const metadata = createMetadata({ title: "Login", path: "/auth/login" });

export default function LoginPage() {
  return (
    <Container className="max-w-xl py-16">
      <SectionHeading eyebrow="Auth" title="Sign in" description="Email/password and Google login can be wired to Supabase Auth." />
      <LoginForm />
    </Container>
  );
}

