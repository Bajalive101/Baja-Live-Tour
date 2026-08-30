import { notFound } from "next/navigation";
import { TourPageView } from "@/components/marketing/TourPageView";
import { getTour, tours } from "@/lib/content/tours";

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export default function TourPage({ params }: { params: { slug: string } }) {
  const tour = getTour(params.slug);
  if (!tour) notFound();

  return <TourPageView tour={tour} />;
}
