import { CLIENT_EMAIL, CLIENT_HOME } from "@/content/client-page";
import { CopyAddress } from "./CopyAddress";
import styles from "./client.module.css";

/** The address, always readable and always beside its copy button. */
export function EmailAddress() {
  const { copy, copied, copyFailed } = CLIENT_HOME.labels;
  return (
    <p className={styles.address}>
      <a href={`mailto:${CLIENT_EMAIL}`}>{CLIENT_EMAIL}</a>
      <CopyAddress address={CLIENT_EMAIL} label={copy} copiedLabel={copied} failedLabel={copyFailed} />
    </p>
  );
}
