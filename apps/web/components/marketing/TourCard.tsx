import Link from "next/link";
import type { Tour } from "@/lib/content/tours";

export function TourCard({ tour }: { tour: Tour }) {
  return (
    <article className="rounded-panel border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-baja-sea">{tour.tourType}</p>
      <h3 className="mt-3 text-xl font-bold">{tour.name}</h3>
      <p className="mt-2 text-slate-700">{tour.tagline}</p>
      <p className="mt-4 text-sm text-slate-600">{tour.route}</p>
      <Link className="mt-5 inline-flex font-semibold text-baja-cactus" href={`/tours/${tour.slug}`}>
        View tour
      </Link>
    </article>
  );
}
