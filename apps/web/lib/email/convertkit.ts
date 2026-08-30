import { hasEnv } from "@/lib/utils/env";

export async function addSubscriber(email: string, tags: string[], source: string) {
  if (!hasEnv("CONVERTKIT_API_KEY") || !hasEnv("CONVERTKIT_FORM_ID")) {
    return {
      configured: false,
      message: "ConvertKit is not configured. Subscriber was not sent to an external service.",
      email,
      tags,
      source
    };
  }

  return {
    configured: true,
    message: "ConvertKit credentials detected; implement the real API call after confirming form ID and tag IDs.",
    email,
    tags,
    source
  };
}
