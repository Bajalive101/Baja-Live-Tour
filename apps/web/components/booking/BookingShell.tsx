import { BookingProgress } from "@/components/booking/BookingProgress";

export function BookingShell({ children, current }: { children: React.ReactNode; current: number }) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-12">
      <BookingProgress current={current} />
      <div className="mt-8 rounded-panel border border-slate-200 bg-white p-6 shadow-sm">{children}</div>
    </section>
  );
}
