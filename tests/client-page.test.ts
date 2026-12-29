import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  CLIENT_EMAIL,
  CLIENT_HOME,
  CLIENT_METADATA,
  CLIENT_PAGE_PATHS,
  CONTACT_PAGE,
  GENERAL_EMAIL,
  QUESTION_STEPS,
  RESULT_STEPS,
  type StartedEmail
} from "@/content/client-page";
import { CLIENT_WORDS } from "@/content/client-words";
import { clientNav, writeToBenCta } from "@/content/nav";
import { clientMailto } from "@/lib/client-email";

/**
 * `/` and `/contact`, the client pages (ADR 0013).
 *
 * The page has one job: a visitor writes to Ben. These check the ways it could
 * stop doing that without looking broken.
 */

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative: string): string => readFileSync(path.join(repoRoot, relative), "utf8");
const source = read("content/client-page.ts") + read("content/client-words.ts");

const emails: readonly StartedEmail[] = [
  GENERAL_EMAIL,
  CLIENT_HOME.onCall.email,
  ...RESULT_STEPS.map((step) => step.email)
];

test("every choice leads to a step, and every step can be reached", () => {
  const steps = new Set<string>([
    ...QUESTION_STEPS.map((step) => step.id),
    ...RESULT_STEPS.map((step) => step.id),
    CLIENT_HOME.onCall.id
  ]);
  const links = [
    ...CLIENT_HOME.choices,
    ...CLIENT_HOME.otherChoices,
    ...QUESTION_STEPS.flatMap((step) => step.choices)
  ].map((choice) => choice.to);
  assert.deepEqual([...new Set(links)].sort(), [...steps].sort());
  assert.equal(links.length, steps.size, "two choices lead to one step");
});

test("Back returns a visitor to the question they came from", () => {
  for (const step of RESULT_STEPS) {
    const asked = QUESTION_STEPS.find((question) => question.choices.some((choice) => choice.to === step.id));
    assert.equal(step.from, asked?.id ?? null, `${step.id} goes back to the wrong step`);
  }
});

test("every started email goes to the one address and asks two lines at most", () => {
  for (const email of emails) {
    const url = new URL(clientMailto(email));
    assert.equal(url.pathname, CLIENT_EMAIL);
    assert.equal(url.searchParams.get("subject"), email.subject.replaceAll("’", "'"));
    const blanks = email.lines.filter((line) => line.endsWith(" "));
    assert.ok(blanks.length <= 2, `${email.subject} asks for ${blanks.length} lines`);
    assert.ok(blanks.includes(`${CLIENT_WORDS["email.about"]} `), `${email.subject} never asks what they do`);
  }
  assert.equal(new Set(emails.map(clientMailto)).size, emails.length, "two results start the same email");
});

test("the only address on the client pages is Ben's", () => {
  const found = source.match(/[\w.+-]+@[\w-]+\.\w+/g) ?? [];
  assert.deepEqual([...new Set(found)], [CLIENT_EMAIL]);
  assert.ok(read("components/client/EmailAddress.tsx").includes("CopyAddress"));
});

test("one promise to answer stands beside every way to write, and nothing promises speed", () => {
  assert.match(CLIENT_HOME.promise, /answer.*reasonable|reasonable.*answer/i);
  assert.equal(CONTACT_PAGE.lede, CLIENT_HOME.promise);
  assert.ok(read("components/client/WriteToBen.tsx").includes("note = CLIENT_PROMISE"));

  const copy = JSON.stringify([CLIENT_HOME, CLIENT_METADATA, CONTACT_PAGE, QUESTION_STEPS, RESULT_STEPS]);
  assert.doesNotMatch(copy, /within (a|an|one|\d+)|same day|\b24\b|business days?|right away I|quickly|guarantee/i);
});

test("the client pages render the record and author no copy", () => {
  assert.ok(read("app/page.tsx").includes("<Triage />"));
  assert.ok(read("components/client/Triage.tsx").includes("CLIENT_HOME"));
  assert.ok(read("app/contact/page.tsx").includes("CONTACT_PAGE"));
  for (const page of CLIENT_PAGE_PATHS) {
    assert.ok(existsSync(path.join(repoRoot, "app", page.slice(1), "page.tsx")), `${page} has no page`);
  }
});

test("the header menu leads to the client pages and one way to write", () => {
  assert.deepEqual(clientNav.map((item) => item.href), ["/#how-i-work", "/contact"]);
  assert.ok(writeToBenCta.href.startsWith(`mailto:${CLIENT_EMAIL}?`));
  const header = read("components/SiteHeader.tsx");
  assert.equal(header.split("writeToBenCta.href").length - 1, 2, "desktop and mobile both carry it");
});

test("the page says who makes the move, and tells the rough weeks of the migration", () => {
  assert.match(CLIENT_HOME.howIWork.lede, /I don’t carry out the move/);
  const migration = RESULT_STEPS.find((step) => step.id === "moving-off");
  assert.ok(migration, "the migration answer is gone");
  assert.match(migration.aside ?? "", /I don’t offer the hands-on move/);
  assert.match(migration.caseText, /problems for several weeks/, "the case hides the rough weeks");
});

test("every line has a place, and stands once", () => {
  const used = ["content/client-page.ts", "content/nav.ts", "components/SiteFooter.tsx", "lib/client-email.ts"]
    .map(read)
    .join("\n");
  for (const key of Object.keys(CLIENT_WORDS)) {
    assert.ok(used.includes(`["${key}"]`) || new RegExp(`\\bW\\.${key}\\b`).test(used), `${key} is shown nowhere`);
  }
  const lines = Object.values(CLIENT_WORDS);
  assert.equal(new Set(lines).size, lines.length, "one line is written twice");
});

test("the steps still work without script", () => {
  const css = read("components/client/client.module.css");
  assert.ok(css.includes("[data-step]:target"), "the no-script view lost its :target rule");
  assert.ok(read("components/client/Triage.tsx").includes("href={`#${choice.to}`}"), "the choices are no longer real links");
});
