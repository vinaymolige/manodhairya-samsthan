import { Card, Button } from "@/components/ui";

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <h2 className="text-2xl font-semibold">Reports and exports</h2>
        <p className="text-sm text-muted-foreground">Generate monthly donation reports, volunteer reports, event reports, and campaign performance exports.</p>
        <div className="flex flex-wrap gap-3">
          <Button type="button">Export donations CSV</Button>
          <Button type="button" variant="outline">Export volunteers CSV</Button>
          <Button type="button" variant="outline">Export campaign report</Button>
        </div>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-xl font-semibold">Report coverage</h3>
        <ul className="grid gap-2 text-sm leading-7 text-muted-foreground md:grid-cols-2">
          <li>• Donation totals, recurring revenue, and receipt status</li>
          <li>• Volunteer approvals, hours, and certificates</li>
          <li>• Event attendance, registrations, and featured content</li>
          <li>• Campaign progress and sponsorship conversions</li>
        </ul>
      </Card>
    </div>
  );
}

