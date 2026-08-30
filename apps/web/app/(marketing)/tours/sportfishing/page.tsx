import { TourPageView } from "@/components/marketing/TourPageView";
import { getTour } from "@/lib/content/tours";

export default function SportfishingPage() {
  return <TourPageView tour={getTour("sportfishing")!} />;
}
