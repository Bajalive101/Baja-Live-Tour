import { NextResponse } from "next/server";
import { tours } from "@/lib/content/tours";

export async function GET() {
  return NextResponse.json({ data: tours, source: "local-source-derived-data" });
}
