import { hasEnv } from "@/lib/utils/env";

export type CheckoutRequest = {
  tourSlug: string;
  departureId: string;
  travelerCount: number;
};

export async function createCheckoutSession(input: CheckoutRequest) {
  if (!hasEnv("STRIPE_SECRET_KEY")) {
    return {
      configured: false,
      message: "Stripe is not configured. Add real keys, products, prices, and webhook secret before enabling checkout.",
      input
    };
  }

  return {
    configured: true,
    message: "Stripe key detected, but product and price mapping must be implemented before live checkout.",
    input
  };
}
