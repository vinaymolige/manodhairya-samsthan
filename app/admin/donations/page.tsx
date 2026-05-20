import { Card, Badge, Button } from "@/components/ui";

const donations = [
  { donor: "Anonymous", amount: "₹5,000", type: "Monthly", status: "Settled" },
  { donor: "Ramesh", amount: "₹12,000", type: "One-time", status: "Captured" },
  { donor: "Priya", amount: "₹3,000", type: "Monthly", status: "Recurring" }
];

export default function AdminDonationsPage() {
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <h2 className="text-2xl font-semibold">Manage donations</h2>
        <p className="text-sm text-muted-foreground">Track one-time and recurring donations, receipts, anonymous donors, and campaign attribution.</p>
      </Card>
      <div className="grid gap-4">
        {donations.map((item) => (
          <Card key={item.donor} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-lg font-semibold">{item.donor}</h3>
              <p className="text-sm text-muted-foreground">{item.type}</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge>{item.status}</Badge>
              <span className="font-semibold">{item.amount}</span>
              <Button type="button" variant="outline" size="sm">Receipt</Button>
            </div>
          </Card>
        ))}
      </div>
      <Card className="space-y-3">
        <h3 className="text-xl font-semibold">Recurring donations</h3>
        <p className="text-sm text-muted-foreground">Automatic renewal reminders, failed payment handling, and revenue forecasting are supported through Supabase + Razorpay webhooks.</p>
      </Card>
    </div>
  );
}

