import { CLIENT_PROMISE, type StartedEmail, WRITE_LABEL } from "@/content/client-page";
import { clientMailto } from "@/lib/client-email";
import { EmailAddress } from "./EmailAddress";
import styles from "./client.module.css";

/** One way to write: the started email, what happens to it, and the address. */
export function WriteToBen({
  email,
  note = CLIENT_PROMISE
}: {
  email: StartedEmail;
  note?: string;
}) {
  return (
    <>
      <div className={styles.go}>
        <a className={styles.button} href={clientMailto(email)}>
          {WRITE_LABEL}
        </a>
        <p>{note}</p>
      </div>
      <EmailAddress />
    </>
  );
}
