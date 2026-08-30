import Link from "next/link";
import { RouteMap } from "@/components/marketing/RouteMap";
import { Section } from "@/components/ui/Section";
import type { Tour } from "@/lib/content/tours";

export function TourPageView({ tour }: { tour: Tour }) {
  return (
    <>
      <section className="bg-baja-sand">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-wide text-baja-sea">{tour.tourType}</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-bold">{tour.name}</h1>
          <p className="mt-5 max-w-2xl text-xl text-slate-700">{tour.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="rounded-panel bg-baja-cactus px-5 py-3 font-semibold text-white" href={`/book/${tour.slug}/date`}>
              Reserve your van
            </Link>
            <Link className="rounded-panel border border-baja-cactus px-5 py-3 font-semibold text-baja-cactus" href="/contact">
              Ask a question
            </Link>
          </div>
        </div>
      </section>
      <Section>
        <div className="grid gap-8 md:grid-cols-[1fr_320px]">
          <div>
            <h2 className="text-3xl font-bold">What is included</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {tour.includes.map((item, index) => (
                <div key={item} className="rounded-panel border border-slate-200 bg-white p-5">
                  <p className="text-sm font-bold text-baja-sea">{String(index + 1).padStart(2, "0")}</p>
                  <p className="mt-2 font-semibold">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <RouteMap route={tour.route} />
            </div>
          </div>
          <aside className="h-fit rounded-panel border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold">Dates and pricing</h2>
            <p className="mt-3 text-sm text-slate-700">{tour.priceNote}</p>
            <div className="mt-5 space-y-3">
              {tour.departures.length ? (
                tour.departures.map((departure) => (
                  <div key={departure.label} className="rounded-panel bg-slate-50 p-3 text-sm">
                    <p className="font-semibold">{departure.label}</p>
                    <p>
                      {departure.startDate} to {departure.endDate}
                    </p>
                    <p>Status: {departure.status}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-700">Departure dates need confirmation.</p>
              )}
            </div>
            <Link className="mt-5 flex justify-center rounded-panel bg-baja-cactus px-4 py-3 font-semibold text-white" href={`/book/${tour.slug}/date`}>
              Start booking
            </Link>
          </aside>
        </div>
      </Section>
    </>
  );
}
