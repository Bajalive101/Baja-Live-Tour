import { TourPageView } from "@/components/marketing/TourPageView";
import { getTour } from "@/lib/content/tours";

export default function WinterTourPage() {
  return <TourPageView tour={getTour("winter-tour")!} />;
}
