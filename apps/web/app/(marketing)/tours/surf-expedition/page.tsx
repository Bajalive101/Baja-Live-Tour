import { TourPageView } from "@/components/marketing/TourPageView";
import { getTour } from "@/lib/content/tours";

export default function SurfExpeditionPage() {
  return <TourPageView tour={getTour("surf-expedition")!} />;
}
