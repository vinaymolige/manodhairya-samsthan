import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { forwardJsonToBackend } from "@/lib/backend-api";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const response = await forwardJsonToBackend("/contact", parsed.data);
  const payload = await response.text();

  if (!response.ok) {
    try {
      return NextResponse.json(JSON.parse(payload), { status: response.status });
    } catch {
      return NextResponse.json({ error: payload || "Backend contact request failed" }, { status: response.status });
    }
  }

  return NextResponse.json(JSON.parse(payload || "{}"));
}

