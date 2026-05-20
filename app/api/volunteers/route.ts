import { NextResponse } from "next/server";
import { volunteerSchema } from "@/lib/validators";
import { rateLimit } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/email";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const limit = rateLimit(`volunteer:${request.headers.get("x-forwarded-for") || "local"}`, 5, 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const body = await request.json().catch(() => null);
  const parsed = volunteerSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  try {
    const supabase = createSupabaseAdminClient();
    await supabase.from("volunteers").insert([{ ...parsed.data, status: "pending", approved: false }]);
  } catch {
    // Optional local dev.
  }

  await sendEmail({ to: parsed.data.email, subject: "Volunteer registration received", html: "<p>Your volunteer application is under review.</p>" });

  return NextResponse.json({ ok: true, whatsappInvite: process.env.NEXT_PUBLIC_WHATSAPP_INVITE || "" });
}

