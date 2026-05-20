import { NextResponse } from "next/server";
import { eventRegistrationSchema } from "@/lib/validators";
import { rateLimit } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/email";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const limit = rateLimit(`event-registration:${request.headers.get("x-forwarded-for") || "local"}`, 10, 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const body = await request.json().catch(() => null);
  const parsed = eventRegistrationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  try {
    const supabase = createSupabaseAdminClient();
    await supabase.from("event_registrations").insert([{ ...parsed.data }]);
  } catch {
    // Optional local dev.
  }

  await sendEmail({ to: parsed.data.email, subject: "Event registration confirmed", html: "<p>Your event registration is confirmed.</p>" });

  return NextResponse.json({ ok: true });
}

