import { NextResponse } from "next/server";
import { createCheckoutSession } from "@/lib/stripe/checkout";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.tourSlug || !body?.departureId || !body?.travelerCount) {
    return NextResponse.json({ error: "tourSlug, departureId, and travelerCount are required" }, { status: 400 });
  }

  const checkout = await createCheckoutSession(body);
  return NextResponse.json(checkout, { status: checkout.configured ? 200 : 501 });
}
