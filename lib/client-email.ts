import { CLIENT_EMAIL, type StartedEmail } from "@/content/client-page";

/** A `mailto:` address that opens the email already started. */
export function clientMailto(email: StartedEmail): string {
  const body = `Hi Ben,\n\n${email.lines.join("\n\n")}\n`;
  return `mailto:${CLIENT_EMAIL}?subject=${encodeURIComponent(email.subject)}&body=${encodeURIComponent(body)}`;
}
