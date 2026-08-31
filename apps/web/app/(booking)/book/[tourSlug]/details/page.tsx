import { BookingShell } from "@/components/booking/BookingShell";

export default function BookingTravelerDetailsPage({ params }: { params: { tourSlug: string } }) {
  return (
    <BookingShell current={1}>
      <p className="text-sm font-bold uppercase tracking-wide text-baja-sea">Booking flow</p>
      <h1 className="mt-3 text-3xl font-bold">Traveler Details</h1>
      <p className="mt-4 text-slate-700">Tour: {params.tourSlug}</p>
      <p className="mt-3 text-slate-700">Collect lead traveler and additional traveler information with React Hook Form and Zod.</p>
    </BookingShell>
  );
}
