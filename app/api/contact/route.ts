import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { rateLimit } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/email";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${request.headers.get("x-forwarded-for") || "local"}`, 5, 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  try {
    const supabase = createSupabaseAdminClient();
    await supabase.from("contact_messages").insert([{ ...parsed.data, status: "new" }]);
  } catch {
    // Database optional during local setup.
  }

  await sendEmail({ to: parsed.data.email, subject: "We received your message", html: "<p>Thank you for contacting Manodhairya Samsthanam.</p>" });

  return NextResponse.json({ ok: true });
}

