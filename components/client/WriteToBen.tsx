import type { StartedEmail } from "@/content/client-page";
import { clientMailto } from "@/lib/client-email";
import { EmailAddress } from "./EmailAddress";
import styles from "./client.module.css";

/** One way to write: the started email, what happens to it, and the address. */
export function WriteToBen({
  action,
  email,
  promise
}: {
  action: string;
  email: StartedEmail;
  promise: string;
}) {
  return (
    <>
      <div className={styles.go}>
        <a className={styles.button} href={clientMailto(email)}>
          {action}
        </a>
        <p>{promise}</p>
      </div>
      <EmailAddress />
    </>
  );
}
