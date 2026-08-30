import { hasEnv } from "@/lib/utils/env";

export async function sendTransactionalEmail(to: string, subject: string) {
  if (!hasEnv("RESEND_API_KEY") || !hasEnv("RESEND_FROM_EMAIL")) {
    return { configured: false, message: "Resend is not configured. No email was sent.", to, subject };
  }

  return { configured: true, message: "Resend credentials detected; implement send after domain verification.", to, subject };
}
