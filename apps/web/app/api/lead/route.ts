import { NextResponse } from "next/server";
import { addSubscriber } from "@/lib/email/convertkit";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.email) return NextResponse.json({ error: "email is required" }, { status: 400 });
  const result = await addSubscriber(body.email, body.tags || [], body.source || "website");
  return NextResponse.json(result, { status: result.configured ? 200 : 202 });
}
