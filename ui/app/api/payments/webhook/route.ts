import { NextResponse } from "next/server";
import { forwardRawToBackend } from "@/lib/backend-api";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature") || "";

  const response = await forwardRawToBackend("/payments/webhook", rawBody, {
    headers: signature ? { "x-razorpay-signature": signature } : {}
  });

  const payload = await response.text();
  if (!response.ok) {
    try {
      return NextResponse.json(JSON.parse(payload), { status: response.status });
    } catch {
      return NextResponse.json({ error: payload || "Backend webhook failed" }, { status: response.status });
    }
  }

  return NextResponse.json(JSON.parse(payload || "{}"));
}

