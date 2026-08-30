import { TourPageView } from "@/components/marketing/TourPageView";
import { getTour } from "@/lib/content/tours";

export default function WhaleWatchingPage() {
  return <TourPageView tour={getTour("whale-watching")!} />;
}
