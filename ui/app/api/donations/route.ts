import { NextResponse } from "next/server";
import { donationSchema } from "@/lib/validators";
import { forwardJsonToBackend } from "@/lib/backend-api";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = donationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const response = await forwardJsonToBackend("/donations", parsed.data);
  const payload = await response.text();

  if (!response.ok) {
    try {
      return NextResponse.json(JSON.parse(payload), { status: response.status });
    } catch {
      return NextResponse.json({ error: payload || "Backend donation request failed" }, { status: response.status });
    }
  }

  return NextResponse.json(JSON.parse(payload || "{}"));
}

