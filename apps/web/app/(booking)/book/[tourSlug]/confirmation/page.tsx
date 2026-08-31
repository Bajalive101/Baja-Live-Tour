import { BookingShell } from "@/components/booking/BookingShell";

export default function BookingConfirmationPage({ params }: { params: { tourSlug: string } }) {
  return (
    <BookingShell current={4}>
      <p className="text-sm font-bold uppercase tracking-wide text-baja-sea">Booking flow</p>
      <h1 className="mt-3 text-3xl font-bold">Confirmation</h1>
      <p className="mt-4 text-slate-700">Tour: {params.tourSlug}</p>
      <p className="mt-3 text-slate-700">Booking confirmation is pending until database, payment, and email integrations are live.</p>
    </BookingShell>
  );
}
