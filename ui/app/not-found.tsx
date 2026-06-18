import Link from "next/link";
import { Container, Card, Button } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24">
      <Card className="mx-auto max-w-xl space-y-4 text-center">
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <p className="text-muted-foreground">The page you are looking for does not exist or has moved.</p>
        <Button asChild><Link href="/">Return home</Link></Button>
      </Card>
    </Container>
  );
}

