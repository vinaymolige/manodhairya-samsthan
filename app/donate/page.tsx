import { ShieldCheck, WalletCards, ReceiptText } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Container, SectionHeading, Card, Badge } from "@/components/ui";
import { DonationForm } from "@/components/forms";
import { campaigns } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export const metadata = createMetadata({ title: "Donate", path: "/donate" });

export default function DonatePage() {
  return (
    <Container className="py-16 space-y-12">
      <SectionHeading eyebrow="Donate" title="Secure donations with progress tracking and transparent receipts" description="One-time and monthly giving support via Razorpay with UPI, cards, net banking, and wallets." />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr]">
        <DonationForm />
        <Card className="space-y-4">
          <h2 className="text-2xl font-semibold">Donation features</h2>
          <ul className="space-y-3 text-sm leading-7 text-muted-foreground">
            <li className="flex gap-2"><ShieldCheck className="mt-1 h-4 w-4 text-primary" /> Secure payment verification and receipts.</li>
            <li className="flex gap-2"><WalletCards className="mt-1 h-4 w-4 text-primary" /> UPI, cards, net banking, and wallets supported.</li>
            <li className="flex gap-2"><ReceiptText className="mt-1 h-4 w-4 text-primary" /> Tax receipt generation and donation history.</li>
          </ul>
        </Card>
      </div>
      <section className="space-y-6">
        <SectionHeading eyebrow="Campaigns" title="Campaign progress" />
        <div className="grid gap-4 lg:grid-cols-3">
          {campaigns.map((campaign) => {
            const progress = Math.round((campaign.raised / campaign.target) * 100);
            return (
              <Card id={campaign.slug} key={campaign.slug} className="space-y-3">
                <Badge>{progress}% funded</Badge>
                <h2 className="text-xl font-semibold">{campaign.title}</h2>
                <p className="text-sm text-muted-foreground">{campaign.impact}</p>
                <div className="h-3 rounded-full bg-muted" aria-hidden="true"><div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} /></div>
                <p className="text-sm text-muted-foreground">{formatCurrency(campaign.raised)} raised of {formatCurrency(campaign.target)}</p>
              </Card>
            );
          })}
        </div>
      </section>
    </Container>
  );
}

