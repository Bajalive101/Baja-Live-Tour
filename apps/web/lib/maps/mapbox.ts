import { hasEnv } from "@/lib/utils/env";

export function getMapStatus() {
  return {
    configured: hasEnv("NEXT_PUBLIC_MAPBOX_TOKEN") || hasEnv("MAPBOX_API_KEY"),
    route: "Mexicali-Calexico border crossing to La Paz"
  };
}
