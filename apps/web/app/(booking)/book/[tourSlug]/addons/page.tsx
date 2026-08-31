import { BookingShell } from "@/components/booking/BookingShell";

export default function BookingAddOnsPage({ params }: { params: { tourSlug: string } }) {
  return (
    <BookingShell current={2}>
      <p className="text-sm font-bold uppercase tracking-wide text-baja-sea">Booking flow</p>
      <h1 className="mt-3 text-3xl font-bold">Add-ons</h1>
      <p className="mt-4 text-slate-700">Tour: {params.tourSlug}</p>
      <p className="mt-3 text-slate-700">Optional rental vehicle, insurance, photography, and merchandise choices need final business rules.</p>
    </BookingShell>
  );
}
