/**
 * `/` and `/contact` — the client pages (ADR 0013).
 *
 * ONE GOAL: a visitor with a problem writes to Ben. Every line both pages
 * show is in `content/client-words.ts`, once. This module says where each goes,
 * and the renderers author none.
 *
 * WHERE THE CLAIMS COME FROM. The cases are Ben's own, told without client
 * names: failed payments and the stock error are the Developer Forward Lite and
 * inventory records already in this repository; build or buy is question page
 * case 18; the migration, the old system and the supply chain company were given
 * by Ben on 2026-12-29. In the migration, Ben wrote the checklist and helped the
 * team with testing and the switch. The kinds of system are the ones Ben
 * confirmed the same day: kinds only, with no product or brand names. The Upwork
 * figures are the profile as it stood in September 2026, and the page says so.
 * Do not add a case, a figure or a client name that Ben
 * has not given.
 *
 * WHAT THE PAGE PROMISES, AND WHAT IT DOES NOT. Ben answers every reasonable
 * email sent to the address on the page, even briefly (his words, 2026-12-29).
 * No speed is promised and none may be implied.
 */

import { CLIENT_WORDS as W } from "./client-words";

export const CLIENT_EMAIL = "ben@benchantech.com";

/** The pages this module speaks for. The chrome reads it to pick their stamp. */
export const CLIENT_PAGE_PATHS = ["/", "/contact"] as const;

/** What Ben does, in the words a buyer looks for. It sits under the name on every page. */
export const CLIENT_TAGLINE = W.tagline;

/** The promise to answer. One line, wherever a visitor can write. */
export const CLIENT_PROMISE = W.promise;

/** The one button that starts an email. */
export const WRITE_LABEL = W.button;

export const HOW_I_WORK_ID = "how-i-work";

export const CLIENT_METADATA = {
  siteName: "BenChanTech",
  home: { title: W["title.home"], description: W["description.home"] },
  contact: { title: W["title.contact"], description: W.promise }
} as const;

/** The started email: what the visitor already told the page, then two blanks at most. */
export interface StartedEmail {
  subject: string;
  lines: readonly string[];
}

const ABOUT_LINE = `${W["email.about"]} `;
const OPTIONAL_LINE = `${W["email.optional"]} `;

const startedEmail = (chosen: string, answered?: string): StartedEmail => ({
  subject: chosen,
  lines: [answered ? `${chosen}. ${answered}.` : `${chosen}.`, ABOUT_LINE, OPTIONAL_LINE]
});

export const GENERAL_EMAIL: StartedEmail = {
  subject: W.question,
  lines: [`${W.question} `, ABOUT_LINE]
};

export interface Choice {
  to: string;
  label: string;
}

/** A step that asks one more question before it answers. */
export interface QuestionStep {
  kind: "question";
  id: string;
  heading: string;
  /** The answer already chosen on the first screen. */
  context: string;
  choices: readonly Choice[];
}

/** A step that answers: what to look at first, one case, one way to write. */
export interface ResultStep {
  kind: "result";
  id: string;
  /** The question step it was reached from, or null for the first screen. */
  from: string | null;
  /** The answer the visitor chose, in the words they chose it by. */
  situation: string;
  heading: string;
  /** Ben's opinion from experience, never a claim with a source (2026-12-29). */
  warning?: string;
  /** What goes wrong first, in his words. */
  why?: string;
  /** What a move needs, never how Ben does it: the method stays private. Opens on a tap. */
  inPlace?: { title: string; lines: readonly string[]; after: string };
  first: string;
  wait: string;
  caseTitle: string;
  caseText: string;
  email: StartedEmail;
  aside?: string;
}

export const CLIENT_HOME = {
  /** The renderer picks out "why" and "why not", the two forks of the mark. */
  logoMeaning: W.logo,
  heading: W.heading,
  intro: W.intro,
  promise: W.promise,
  record: W.record,
  question: W.question,
  choices: [
    { to: "moving-off", label: W["choice.moving-off"] },
    { to: "old-system", label: W["choice.old-system"] },
    { to: "breaking", label: W["choice.breaking"] },
    { to: "build-or-buy", label: W["choice.build-or-buy"] },
    { to: "one-person", label: W["choice.one-person"] }
  ] satisfies readonly Choice[],
  otherChoices: [
    { to: "scattered", label: W["choice.scattered"] },
    { to: "not-sure", label: W["choice.not-sure"] },
    { to: "on-call", label: W["choice.on-call"] }
  ] satisfies readonly Choice[],
  labels: {
    first: W["answer.first"],
    wait: W["answer.wait"],
    back: W["label.back"],
    startOver: W["label.startOver"],
    copy: W["label.copy"],
    copied: W["label.copied"],
    copyFailed: W["label.copyFailed"]
  },
  onCall: {
    id: "on-call",
    situation: W["choice.on-call"],
    heading: W["on-call.heading"],
    body: W["on-call.body"],
    email: startedEmail(W["choice.on-call"])
  },
  afterYouWrite: {
    heading: W["write.heading"],
    steps: [
      { title: W["write.1.title"], body: W["write.1.body"] },
      { title: W["write.2.title"], body: W["write.2.body"] },
      { title: W["write.3.title"], body: W["write.3.body"] }
    ],
    note: W["write.note"]
  },
  howIWork: {
    idea: W["how.idea"],
    heading: W["how.heading"],
    lede: W["how.lede"],
    steps: [
      { title: W["how.1.title"], body: W["how.1.body"] },
      { title: W["how.2.title"], body: W["how.2.body"] },
      { title: W["how.3.title"], body: W["how.3.body"] },
      { title: W["how.4.title"], body: W["how.4.body"] }
    ],
    record: W["how.record"]
  },
  about: {
    heading: W["about.heading"],
    portraitAlt: "Ben Chan",
    body: [W["about.1"], W["about.2"], W["about.3"]]
  },
  /** The renderer links "my profile", or the whole line if those words go. */
  sourceNote: { text: W["about.source"], linked: "my profile", href: "/upwork" }
} as const;

export const QUESTION_STEPS: readonly QuestionStep[] = [
  {
    kind: "question",
    id: "breaking",
    heading: W["breaking.question"],
    context: W["choice.breaking"],
    choices: [
      { to: "breaking-now", label: W["breaking.yes"] },
      { to: "breaking-on-and-off", label: W["breaking.no"] }
    ]
  },
  {
    kind: "question",
    id: "one-person",
    heading: W["one-person.question"],
    context: W["choice.one-person"],
    choices: [
      { to: "still-here", label: W["one-person.yes"] },
      { to: "already-gone", label: W["one-person.no"] }
    ]
  }
];

/** What the email says after a follow-up question: the question, then their answer. */
const followUp = (chosen: string, question: string, answer: string): StartedEmail =>
  startedEmail(chosen, `${question} ${answer}`);

export const RESULT_STEPS: readonly ResultStep[] = [
  {
    kind: "result",
    id: "moving-off",
    from: null,
    situation: W["choice.moving-off"],
    heading: W["moving-off.heading"],
    warning: W["big-bang"],
    why: W["big-bang.why"],
    inPlace: {
      title: W["in-place.title"],
      lines: [W["in-place.1"], W["in-place.2"], W["in-place.3"], W["in-place.4"], W["in-place.5"]],
      after: W["in-place.after"]
    },
    first: W["moving-off.first"],
    wait: W["moving-off.wait"],
    caseTitle: W["moving-off.caseTitle"],
    caseText: W["moving-off.case"],
    email: startedEmail(W["choice.moving-off"]),
    aside: W["moving-off.aside"]
  },
  {
    kind: "result",
    id: "old-system",
    from: null,
    situation: W["choice.old-system"],
    heading: W["old-system.heading"],
    first: W["old-system.first"],
    wait: W["old-system.wait"],
    caseTitle: W["old-system.caseTitle"],
    caseText: W["old-system.case"],
    email: startedEmail(W["choice.old-system"])
  },
  {
    kind: "result",
    id: "breaking-now",
    from: "breaking",
    situation: W["choice.breaking"],
    heading: W["breaking-now.heading"],
    first: W["breaking-now.first"],
    wait: W["breaking-now.wait"],
    caseTitle: W["breaking-now.caseTitle"],
    caseText: W["breaking-now.case"],
    email: followUp(W["choice.breaking"], W["breaking.question"], W["breaking.yes"]),
    aside: W["breaking-now.aside"]
  },
  {
    kind: "result",
    id: "breaking-on-and-off",
    from: "breaking",
    situation: W["choice.breaking"],
    heading: W["breaking-on-and-off.heading"],
    first: W["breaking-on-and-off.first"],
    wait: W["breaking-on-and-off.wait"],
    caseTitle: W["breaking-on-and-off.caseTitle"],
    caseText: W["breaking-on-and-off.case"],
    email: followUp(W["choice.breaking"], W["breaking.question"], W["breaking.no"])
  },
  {
    kind: "result",
    id: "build-or-buy",
    from: null,
    situation: W["choice.build-or-buy"],
    heading: W["build-or-buy.heading"],
    warning: W["big-bang"],
    first: W["build-or-buy.first"],
    wait: W["build-or-buy.wait"],
    caseTitle: W["build-or-buy.caseTitle"],
    caseText: W["build-or-buy.case"],
    email: startedEmail(W["choice.build-or-buy"])
  },
  {
    kind: "result",
    id: "still-here",
    from: "one-person",
    situation: W["choice.one-person"],
    heading: W["still-here.heading"],
    first: W["still-here.first"],
    wait: W["still-here.wait"],
    caseTitle: W["still-here.caseTitle"],
    caseText: W["still-here.case"],
    email: followUp(W["choice.one-person"], W["one-person.question"], W["one-person.yes"])
  },
  {
    kind: "result",
    id: "already-gone",
    from: "one-person",
    situation: W["choice.one-person"],
    heading: W["already-gone.heading"],
    first: W["already-gone.first"],
    wait: W["already-gone.wait"],
    caseTitle: W["old-system.caseTitle"],
    caseText: W["old-system.case"],
    email: followUp(W["choice.one-person"], W["one-person.question"], W["one-person.no"])
  },
  {
    kind: "result",
    id: "scattered",
    from: null,
    situation: W["choice.scattered"],
    heading: W["scattered.heading"],
    first: W["scattered.first"],
    wait: W["scattered.wait"],
    caseTitle: W["scattered.caseTitle"],
    caseText: W["scattered.case"],
    email: startedEmail(W["choice.scattered"])
  },
  {
    kind: "result",
    id: "not-sure",
    from: null,
    situation: W["choice.not-sure"],
    heading: W["not-sure.heading"],
    first: W["not-sure.first"],
    wait: W["not-sure.wait"],
    caseTitle: W["not-sure.caseTitle"],
    caseText: W["not-sure.case"],
    email: startedEmail(W["choice.not-sure"])
  }
];

export const CONTACT_PAGE = {
  eyebrow: W["menu.contact"],
  heading: W.button,
  lede: W.promise,
  note: W["write.3.body"],
  helps: { heading: W["contact.helps"], body: W["write.1.body"] },
  other: { heading: W["contact.other"], body: W["contact.other.body"] },
  limits: { heading: W["contact.limits"], body: W["contact.limits.body"] }
} as const;
