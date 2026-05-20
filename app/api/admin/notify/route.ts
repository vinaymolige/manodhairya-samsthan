import { NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/email";

export async function POST(request: Request) {
  const limit = rateLimit(`admin-notify:${request.headers.get("x-forwarded-for") || "local"}`, 5, 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const body = await request.json().catch(() => ({}));
  const email = typeof body?.email === "string" ? body.email : "admin@example.org";

  await sendEmail({ to: email, subject: "Admin notification", html: "<p>You have a new admin notification.</p>" });
  return NextResponse.json({ ok: true });
}

