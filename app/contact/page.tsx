import type { Metadata } from "next";
import { WriteToBen } from "@/components/client/WriteToBen";
import styles from "@/components/client/client.module.css";
import { CLIENT_METADATA, CONTACT_PAGE, GENERAL_EMAIL } from "@/content/client-page";

export const metadata: Metadata = {
  title: CLIENT_METADATA.contact.title,
  description: CLIENT_METADATA.contact.description,
  alternates: { canonical: "/contact" }
};

export default function ContactPage() {
  const { helps, other, limits } = CONTACT_PAGE;
  return (
    <div className={styles.page}>
      <article className={styles.contact}>
        <p className={styles.eyebrow}>{CONTACT_PAGE.eyebrow}</p>
        <h1>{CONTACT_PAGE.heading}</h1>
        <p className={styles.contactLede}>{CONTACT_PAGE.lede}</p>
        <WriteToBen action={CONTACT_PAGE.action} email={GENERAL_EMAIL} promise={CONTACT_PAGE.promise} />
        {[helps, other, limits].map((part) => (
          <section key={part.heading}>
            <h2>{part.heading}</h2>
            <p className={styles.contactText}>{part.body}</p>
          </section>
        ))}
      </article>
    </div>
  );
}
