import { TourPageView } from "@/components/marketing/TourPageView";
import { getTour } from "@/lib/content/tours";

export default function KiteExpeditionPage() {
  return <TourPageView tour={getTour("kite-expedition")!} />;
}
