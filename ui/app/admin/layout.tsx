import type { Metadata } from "next";
import { DashboardShell } from "@/components/site-shell";
import { createMetadata } from "@/lib/seo";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...createMetadata({ title: "Admin", path: "/admin" }),
  robots: { index: false, follow: false }
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return <DashboardShell title="NGO operations dashboard">{children}</DashboardShell>;
}

