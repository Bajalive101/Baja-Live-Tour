export type AnalyticsEvent =
  | "tour_page_viewed"
  | "booking_started"
  | "booking_step_completed"
  | "booking_completed"
  | "email_signup"
  | "contact_form_submitted"
  | "blog_post_viewed";

export function trackEvent(event: AnalyticsEvent, properties: Record<string, unknown>) {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    return { configured: false, event, properties };
  }

  return { configured: true, event, properties };
}
