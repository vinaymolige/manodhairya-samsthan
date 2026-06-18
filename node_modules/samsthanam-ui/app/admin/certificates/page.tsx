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
      <Card className="space-y-3">
        <h3 className="text-xl font-semibold">Certificate workflow</h3>
        <ul className="grid gap-2 text-sm leading-7 text-muted-foreground md:grid-cols-2">
          <li>• Select volunteer or donor record</li>
          <li>• Merge participation dates and hours</li>
          <li>• Export PDF with NGO branding</li>
          <li>• Store issuance history for audits</li>
        </ul>
      </Card>
    </div>
  );
}

