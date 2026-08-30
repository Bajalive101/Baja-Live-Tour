import { NextResponse } from "next/server";
import { getTour } from "@/lib/content/tours";

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  const tour = getTour(params.slug);
  if (!tour) return NextResponse.json({ error: "Tour not found" }, { status: 404 });
  return NextResponse.json({ data: tour.departures, note: "Availability is not connected to a live database yet." });
}
