"use client";

import { useEffect, useState } from "react";
import styles from "./client.module.css";

/**
 * Copies the address, for a visitor whose browser opens no mail app.
 *
 * It renders nothing until it has mounted: without script the button could do
 * nothing, and the address beside it is a real link either way.
 */
export function CopyAddress({
  address,
  label,
  copiedLabel,
  failedLabel
}: {
  address: string;
  label: string;
  copiedLabel: string;
  failedLabel: string;
}) {
  const [ready, setReady] = useState(false);
  const [said, setSaid] = useState("");
  useEffect(() => setReady(true), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setSaid(copiedLabel);
    } catch {
      setSaid(failedLabel);
    }
  };

  return (
    <>
      {ready ? (
        <button className={styles.copy} type="button" onClick={copy}>
          {label}
        </button>
      ) : null}
      <span className={styles.said} role="status">
        {said}
      </span>
    </>
  );
}
