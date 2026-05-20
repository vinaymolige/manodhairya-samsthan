import { Card, Button } from "@/components/ui";

export default function AdminCertificatesPage() {
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <h2 className="text-2xl font-semibold">Certificates</h2>
        <p className="text-sm text-muted-foreground">Generate volunteer participation certificates and donation appreciation letters.</p>
        <div className="flex flex-wrap gap-3">
          <Button type="button">Generate volunteer certificate</Button>
          <Button type="button" variant="outline">Generate donor receipt</Button>
        </div>
      </Card>
    </div>
  );
}

