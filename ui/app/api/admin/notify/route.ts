import { NextResponse } from "next/server";
import { forwardJsonToBackend } from "@/lib/backend-api";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const response = await forwardJsonToBackend("/admin/notify", body);
  const payload = await response.text();

  if (!response.ok) {
    try {
      return NextResponse.json(JSON.parse(payload), { status: response.status });
    } catch {
      return NextResponse.json({ error: payload || "Backend admin notification failed" }, { status: response.status });
    }
  }

  return NextResponse.json(JSON.parse(payload || "{}"));
}

