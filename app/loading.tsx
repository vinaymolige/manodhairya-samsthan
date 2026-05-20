import { Container, Card } from "@/components/ui";

export default function Loading() {
  return (
    <Container className="py-24">
      <Card className="mx-auto max-w-xl animate-pulse space-y-4">
        <div className="h-8 w-2/3 rounded bg-muted" />
        <div className="h-4 w-full rounded bg-muted" />
        <div className="h-4 w-5/6 rounded bg-muted" />
      </Card>
    </Container>
  );
}

