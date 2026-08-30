import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { TourCard } from "@/components/marketing/TourCard";
import { audienceSegments, brand } from "@/lib/content/brand";
import { tours } from "@/lib/content/tours";

export default function HomePage() {
  return (
    <>
      <section className="bg-baja-sand">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-baja-sea">{brand.motto}</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-tight text-baja-ink">Everything handled. Just bring the sunscreen.</h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-700">{brand.oneLine}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="rounded-panel bg-baja-cactus px-5 py-3 font-semibold text-white" href="/tours/winter-tour">
                Book My Adventure
              </Link>
              <Link className="rounded-panel border border-baja-cactus px-5 py-3 font-semibold text-baja-cactus" href="/tours">
                Explore tours
              </Link>
            </div>
          </div>
          <div className="rounded-panel bg-white p-6 shadow-sm">
            <p className="font-semibold text-baja-ink">Source-tracked launch focus</p>
            <ul className="mt-4 space-y-3 text-slate-700">
              <li>Flagship 10-day guided overland journey</li>
              <li>Expert local guides and dedicated mechanics</li>
              <li>Beachside camping and campfire dinners</li>
              <li>Camper van, 4x4, and adventure-ready routes</li>
            </ul>
          </div>
        </div>
      </section>
      <Section>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-baja-sea">Tours</p>
            <h2 className="mt-2 text-3xl font-bold">Six product pages from the source document</h2>
          </div>
          <Link className="font-semibold text-baja-cactus" href="/tours">
            View all
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {tours.slice(0, 3).map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      </Section>
      <Section className="pt-0">
        <h2 className="text-3xl font-bold">Target audiences</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-4">
          {audienceSegments.map((segment) => (
            <article key={segment.id} className="rounded-panel border border-slate-200 bg-white p-5">
              <h3 className="font-bold">{segment.label}</h3>
              <p className="mt-2 text-sm text-slate-700">{segment.description}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
