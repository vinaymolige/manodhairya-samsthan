import { NextResponse } from "next/server";
import { donationSchema } from "@/lib/validators";
import { buildRazorpayOrderPayload, getRazorpayConfig } from "@/lib/razorpay";
import { rateLimit } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const limit = rateLimit(`donation:${request.headers.get("x-forwarded-for") || "local"}`, 8, 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const body = await request.json().catch(() => null);
  const parsed = donationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  try {
    const supabase = createSupabaseAdminClient();
    await supabase.from("donations").insert([{ ...parsed.data, status: "initiated" }]);
  } catch {
    // Optional local dev.
  }

  const config = getRazorpayConfig();
  const amountInPaise = Math.round(Number(parsed.data.amount) * 100);
  const order = buildRazorpayOrderPayload(amountInPaise, `donation_${Date.now()}`);

  return NextResponse.json({
    ok: true,
    paymentProvider: config.keyId ? "razorpay" : "mock",
    order,
    checkoutUrl: "/donate?payment=ready"
  });
}

