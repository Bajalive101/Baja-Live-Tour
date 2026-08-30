import { TourPageView } from "@/components/marketing/TourPageView";
import { getTour } from "@/lib/content/tours";

export default function DiveExpeditionPage() {
  return <TourPageView tour={getTour("dive-expedition")!} />;
}
