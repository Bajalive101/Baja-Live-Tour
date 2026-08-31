import { BookingShell } from "@/components/booking/BookingShell";

export default function BookingDatePage({ params }: { params: { tourSlug: string } }) {
  return (
    <BookingShell current={0}>
      <p className="text-sm font-bold uppercase tracking-wide text-baja-sea">Booking flow</p>
      <h1 className="mt-3 text-3xl font-bold">Date</h1>
      <p className="mt-4 text-slate-700">Tour: {params.tourSlug}</p>
      <p className="mt-3 text-slate-700">Select a departure window. Availability is local placeholder data until the database is configured.</p>
    </BookingShell>
  );
}
