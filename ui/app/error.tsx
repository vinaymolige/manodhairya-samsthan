"use client";

import Link from "next/link";
import { Container, Card, Button } from "@/components/ui";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <Container className="py-24">
      <Card className="mx-auto max-w-xl space-y-4 text-center">
        <h1 className="text-3xl font-semibold">Something went wrong</h1>
        <p className="text-muted-foreground">Please try again. If the issue continues, contact the NGO team.</p>
        <div className="flex justify-center gap-3">
          <Button type="button" onClick={reset}>Try again</Button>
          <Button asChild variant="outline"><Link href="/contact">Contact support</Link></Button>
        </div>
      </Card>
    </Container>
  );
}

