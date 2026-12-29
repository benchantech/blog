import { CLIENT_EMAIL, type StartedEmail } from "@/content/client-page";
import { CLIENT_WORDS } from "@/content/client-words";

/** A `mailto:` address that opens the email already started. */
export function clientMailto(email: StartedEmail): string {
  /* Straight apostrophes: some mail apps show a curly one wrongly when it comes from a link. */
  const plain = (text: string): string => encodeURIComponent(text.replace(/[‘’]/g, "'"));
  const body = `${CLIENT_WORDS["email.greeting"]}\n\n${email.lines.join("\n\n")}\n`;
  return `mailto:${CLIENT_EMAIL}?subject=${plain(email.subject)}&body=${plain(body)}`;
}
