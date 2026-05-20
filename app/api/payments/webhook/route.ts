import { NextResponse } from "next/server";
import crypto from "crypto";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature") || "";
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET || "";

  if (secret) {
    const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
    if (expected !== signature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
  }

  try {
    const payload = JSON.parse(rawBody);
    const supabase = createSupabaseAdminClient();
    await supabase.from("donations").update({ status: "paid", webhook_payload: payload }).eq("id", payload?.payload?.payment?.entity?.notes?.donation_id || "");
  } catch {
    // Keep webhook resilient even when database is not yet configured.
  }

  return NextResponse.json({ ok: true });
}

