import { TourCard } from "@/components/marketing/TourCard";
import { Section } from "@/components/ui/Section";
import { tours } from "@/lib/content/tours";

export default function ToursPage() {
  return (
    <Section>
      <p className="text-sm font-bold uppercase tracking-wide text-baja-sea">Tour catalog</p>
      <h1 className="mt-3 text-4xl font-bold">Baja Live Tour expeditions</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-700">
        Source-derived tour pages. Pricing, media, availability, and external booking services still need confirmation.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {tours.map((tour) => (
          <TourCard key={tour.slug} tour={tour} />
        ))}
      </div>
    </Section>
  );
}
