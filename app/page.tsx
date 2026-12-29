import type { Metadata } from "next";
import Link from "next/link";
import { EmailAddress } from "@/components/client/EmailAddress";
import { Triage } from "@/components/client/Triage";
import { WriteToBen } from "@/components/client/WriteToBen";
import styles from "@/components/client/client.module.css";
import { cx } from "@/components/provenance/cx";
import {
  CLIENT_EMAIL,
  CLIENT_HOME,
  CLIENT_METADATA,
  GENERAL_EMAIL,
  HOW_I_WORK_ID
} from "@/content/client-page";
import { clientMailto } from "@/lib/client-email";

/*
 * `/` is the client page (ADR 0013). The $20 company experiment that stood here
 * is whole at /experiments/20-dollar-company, in
 * `components/company/CompanyOperatingRecord.tsx`.
 */

export const metadata: Metadata = {
  title: CLIENT_METADATA.home.title,
  description: CLIENT_METADATA.home.description,
  alternates: { canonical: "/" },
  openGraph: { siteName: CLIENT_METADATA.siteName, type: "website", url: "/" }
};

function Steps({ steps }: { steps: readonly { title: string; body: string }[] }) {
  return (
    <ol className={styles.steps}>
      {steps.map((step) => (
        <li key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Puts the first "why" and the first "why not" in the colours of their forks. */
function LogoMeaning({ text }: { text: string }) {
  let why = false;
  let whyNot = false;
  return text.split(/\b(why not|why)\b/i).map((part, index) => {
    const word = part.toLowerCase();
    if (word === "why" && !why) {
      why = true;
      return <b className={styles.why} key={index}>{part}</b>;
    }
    if (word === "why not" && !whyNot) {
      whyNot = true;
      return <b className={styles.whyNot} key={index}>{part}</b>;
    }
    return part;
  });
}

/** A line with one phrase linked, or the whole line if the phrase isn't in it. */
function LinkedLine({ text, linked, href }: { text: string; linked: string; href: string }) {
  const at = text.indexOf(linked);
  if (at === -1) return <Link href={href}>{text}</Link>;
  return (
    <>
      {text.slice(0, at)}
      <Link href={href}>{linked}</Link>
      {text.slice(at + linked.length)}
    </>
  );
}

export default function Home() {
  const { logoMeaning, promise, afterYouWrite, howIWork, about, sourceNote } = CLIENT_HOME;

  return (
    <div className={styles.page}>
      <p className={styles.meaning}>
        <LogoMeaning text={logoMeaning} />
      </p>

      <Triage />

      <section className={cx(styles.band, styles.tint)}>
        <h2>{afterYouWrite.heading}</h2>
        <Steps steps={afterYouWrite.steps} />
        <WriteToBen email={GENERAL_EMAIL} note={afterYouWrite.note} />
      </section>

      <section className={cx(styles.band, styles.ink)} id={HOW_I_WORK_ID}>
        <p className={styles.idea}>{howIWork.idea}</p>
        <h2>{howIWork.heading}</h2>
        <p className={styles.lede}>{howIWork.lede}</p>
        <Steps steps={howIWork.steps} />
        <p className={styles.after}>{howIWork.record}</p>
        <p className={styles.close}>
          {promise}{" "}
          <a href={clientMailto(GENERAL_EMAIL)}>{CLIENT_EMAIL}</a>
        </p>
      </section>

      <section className={cx(styles.band, styles.about)}>
        <div className={styles.portrait}>
          <img src="/ben-chan.jpg" alt={about.portraitAlt} width={240} height={240} />
        </div>
        <div className={styles.aboutText}>
          <h2>{about.heading}</h2>
          {about.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <EmailAddress />
        </div>
      </section>

      <p className={styles.sourceNote}>
        <LinkedLine {...sourceNote} />
      </p>
    </div>
  );
}
