/**
 * `/` and `/contact` — the client pages (ADR 0013).
 *
 * ONE GOAL: a visitor with a problem writes to Ben. Every string on both pages
 * lives here, so a claim has one definition and the renderers author none.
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

export const CLIENT_EMAIL = "ben@benchantech.com";

/** The pages this module speaks for. The chrome reads it to pick their stamp. */
export const CLIENT_PAGE_PATHS = ["/", "/contact"] as const;

/** What Ben does, in the words a buyer looks for. It sits under the name on every page. */
export const CLIENT_TAGLINE = "Legacy System Migration Consultant";

export const HOW_I_WORK_ID = "how-i-work";

export const CLIENT_METADATA = {
  siteName: "BenChanTech",
  home: {
    title: "Legacy System Migration Consultant | Ben Chan, BenChanTech",
    description:
      "Independent legacy system migration consultant. I get your team ready to migrate, test and verify the move themselves, and I answer every reasonable email."
  },
  contact: {
    title: "Write to Ben Chan | BenChanTech",
    description:
      "Tell Ben Chan what's going on in two lines. Every reasonable email sent to this address gets an answer, even if it's short."
  }
} as const;

/** The started email. Two lines to fill in, and the second one is optional. */
export interface StartedEmail {
  subject: string;
  lines: readonly string[];
}

const ABOUT_LINE = "What we do, and who it's for: ";
const OPTIONAL_LINE = "Optional, what we've noticed or tried: ";

const startedEmail = (subject: string, opening: string): StartedEmail => ({
  subject,
  lines: [opening, ABOUT_LINE, OPTIONAL_LINE]
});

export const GENERAL_EMAIL: StartedEmail = {
  subject: "What's going on",
  lines: ["What's going on: ", ABOUT_LINE]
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
  context: string;
  choices: readonly Choice[];
}

/** A step that answers: what to look at first, one case, one way to write. */
export interface ResultStep {
  kind: "result";
  id: string;
  /** The question step it was reached from, or null for the first screen. */
  from: string | null;
  situation: string;
  heading: string;
  first: string;
  wait: string;
  caseTitle: string;
  /** Plain text, or labelled parts where the case is a list. */
  caseBody: readonly { label?: string; text: string }[];
  action: string;
  email: StartedEmail;
  promise: string;
  aside?: string;
}

export const CLIENT_HOME = {
  logoMeaning: {
    before: "Two tuning forks, one turned over: ",
    why: "why",
    between: ", and ",
    whyNot: "why not",
    after: "? I ask both before you spend."
  },
  heading: "Find out what to move, fix or leave for now",
  intro: "I’m Ben Chan, and it’s just me. I get your team ready to migrate, test and verify the move themselves.",
  promise: "Write me two lines. I answer every reasonable email, even if briefly.",
  record: "58 jobs on Upwork, rated 5.0 from 26 reviews. Many of those clients ran very different systems, so I can learn both your old one and your new one.",
  question: "What’s going on?",
  choices: [
    { to: "moving-off", label: "We need to move off an old system" },
    { to: "old-system", label: "We still depend on an old system nobody understands" },
    { to: "breaking", label: "Something keeps breaking" },
    { to: "build-or-buy", label: "We’re about to build, buy or bring in AI" },
    { to: "one-person", label: "One person holds it all, or has left" }
  ] satisfies readonly Choice[],
  otherChoices: [
    { to: "scattered", label: "Our expertise is hard to find" },
    { to: "not-sure", label: "I’m not sure" },
    { to: "on-call", label: "I need someone on call or every week" }
  ] satisfies readonly Choice[],
  labels: {
    first: "I’d look at first",
    wait: "Can probably wait",
    back: "Back",
    startOver: "Start over",
    chooseElse: "Choose something else",
    copy: "Copy address",
    copied: "Copied",
    copyFailed: "Copying didn’t work here. Press and hold the address instead."
  },
  onCall: {
    id: "on-call",
    situation: "Someone on call or every week",
    heading: "I’m not the right choice for that, but one problem may be",
    body: [
      "I work alone, so I can’t promise to be on call or there every week. A managed IT provider or a developer on contract would suit you better.",
      "Is there one problem behind it that you’d like sorted out first? That I may be able to help with."
    ],
    action: "Tell Ben the one problem",
    email: startedEmail(
      "One problem behind our on-call needs",
      "We need regular help, but there's one problem behind it."
    ),
    promise: "Two lines will do. I answer every reasonable email myself, and if it isn’t for me I’ll say so."
  },
  afterYouWrite: {
    heading: "What happens when you write",
    steps: [
      {
        title: "You write two lines",
        body: "What your business does and who it’s for helps me most. Anything else is optional."
      },
      {
        title: "I answer you myself",
        body: "Every reasonable email sent to the address on this page gets an answer, even if it’s short. If I’m not the right person, I’ll say so."
      },
      {
        title: "You decide what’s next",
        body: "Writing is free and commits you to nothing. Paid work starts only once we’ve both agreed to it."
      }
    ],
    action: "Write to Ben",
    promise: "The email opens already started, so you only fill in the blanks."
  },
  howIWork: {
    idea: "Knowledge compounding",
    heading: "What you learn should keep adding up",
    lede: "If we do work together, it goes in this order. In a migration, I don’t carry out the move. Your team does, once they’re ready.",
    steps: [
      {
        title: "Triage",
        body: "You get a short written list: what to fix now, what can wait, and what to buy or leave alone."
      },
      {
        title: "Fix",
        body: "We deal with the urgent part first, and I write down how your business works and why."
      },
      {
        title: "Teach",
        body: "I learn your business like a language, then teach your team a tried method: how to set up, test and verify the work themselves."
      },
      {
        title: "Leave",
        body: "Your team fixes a bug or adds a feature without me. Several client teams have added major features on their own since."
      }
    ],
    record:
      "The written record is yours. I call it a seed, because your people and AI tools can keep growing it. My general method for making one, the YY Method, stays with me. You pay for the time I put in, arranged around both our schedules.",
    close: "If that’s how you’d like to work, tell me what’s going on: "
  },
  about: {
    heading: "It’s just me",
    portraitAlt: "Ben Chan",
    body: [
      "A migration takes someone who can understand both sides. I’ve worked, at different depths, with online stores, stock, payments, customer and accounting tools, custom PHP systems, and businesses that run on spreadsheets.",
      "I’ve been programming for about 35 years, working through Upwork for more than 10, and teaching violin in public since 2007. I’m also conversant and literate in Mandarin, thanks in large part to a good tutor.",
      "I work with companies that depend on old systems or on what a few people know, and with independent experts. If you’re wondering whether your problem is worth an email, send it."
    ]
  },
  sourceNote: {
    before: "Upwork figures are from ",
    linkLabel: "my profile",
    href: "/upwork",
    after: " as it stood in September 2026. Clients aren’t named here."
  }
} as const;

export const QUESTION_STEPS: readonly QuestionStep[] = [
  {
    kind: "question",
    id: "breaking",
    heading: "Is it hurting customers right now?",
    context: "Something keeps breaking.",
    choices: [
      { to: "breaking-now", label: "Yes, right now" },
      { to: "breaking-on-and-off", label: "No, it comes and goes" }
    ]
  },
  {
    kind: "question",
    id: "one-person",
    heading: "Are they still with you?",
    context: "One person holds it all, or has left.",
    choices: [
      { to: "still-here", label: "Yes, for now" },
      { to: "already-gone", label: "No, they’ve gone" }
    ]
  }
];

export const RESULT_STEPS: readonly ResultStep[] = [
  {
    kind: "result",
    id: "moving-off",
    from: null,
    situation: "You need to move off an old system",
    heading: "Get your team ready before you switch",
    first: "What the new system must do on day one, and how your team will check that it does.",
    wait: "Anything you don’t need on day one. The whole move may be able to wait too, if the old system still does its job.",
    caseTitle: "A fairly smooth switch, with rough weeks around it",
    caseBody: [
      {
        text: "Before AI, we moved from an old e-commerce admin system to a new one. I wrote the checklist and helped the team test and switch over. The new build had problems for several weeks before the switch and a few weeks after. The switch itself went fairly smoothly, and the contract for the old system was formally ended."
      }
    ],
    action: "Tell Ben what we’re moving off",
    email: startedEmail("We need to move off an old system", "We need to move off an old system."),
    promise: "Not sure you need to move yet? Say so. I answer every reasonable email myself, even if briefly.",
    aside: "I’ve done this work by hand, so I know what your team will face. I don’t offer the hands-on move now. I get your people ready to make it themselves."
  },
  {
    kind: "result",
    id: "breaking-now",
    from: "breaking",
    situation: "Hurting customers right now",
    heading: "Get relief first, then fix the rest",
    first: "The failure that happens most often. Fixing that one usually brings relief soonest.",
    wait: "Upgrades, tidying up and new features. Every extra change makes the cause harder to find.",
    caseTitle: "Failed payments went from one in ten to almost none",
    caseBody: [
      {
        text: "A client’s system had just launched and its developers weren’t available. I fixed the most frequent errors first and put off a risky upgrade."
      }
    ],
    action: "Tell Ben what’s breaking",
    email: startedEmail(
      "Something is breaking and it's hurting customers",
      "Something is breaking, and it's hurting customers now."
    ),
    promise: "Two lines are enough. Every reasonable email gets an answer from me, even if it’s a short one.",
    aside: "I’m not an emergency service. If you need someone tonight, start with whoever hosts or built the system."
  },
  {
    kind: "result",
    id: "breaking-on-and-off",
    from: "breaking",
    situation: "It comes and goes",
    heading: "Find the cause before you pay for a cure",
    first: "The places where two systems meet, and what changed just before each failure.",
    wait: "Replacing either system.",
    caseTitle: "A stock error was found and stopped in about three hours",
    caseBody: [
      {
        text: "The vendor was sure the fault wasn’t theirs. I suspected their test server, and kept both teams on one call until that was confirmed and stopped."
      }
    ],
    action: "Tell Ben what keeps failing",
    email: startedEmail("Something breaks on and off", "Something breaks on and off, and we don't know why."),
    promise:
      "You don’t need to know the cause to write. I answer every reasonable email myself, even if briefly, and it commits you to nothing."
  },
  {
    kind: "result",
    id: "old-system",
    from: null,
    situation: "An old system nobody understands",
    heading: "You may not need the full rebuild yet",
    first: "The part your business can’t run without, and what’s keeping it alive.",
    wait: "The full rebuild. A new layer around the old system can buy you time to learn what it knows.",
    caseTitle: "A business avoided a massive rebuild for years",
    caseBody: [
      {
        text: "They ran on an aging, flawed system that I hadn’t built. I put a new layer around it, and used AI to document what it knew. It was a calculated decision, and it worked out for them. The business has since wound down."
      }
    ],
    action: "Tell Ben about our old system",
    email: startedEmail("We depend on an old system", "We depend on an old system that nobody fully understands."),
    promise:
      "Say what it does for you, in your own words. I’ll answer any reasonable email myself, and if I’m not the right person I’ll say so."
  },
  {
    kind: "result",
    id: "build-or-buy",
    from: null,
    situation: "About to build, buy or bring in AI",
    heading: "Test it small before you commit",
    first: "Who will look after it in two years, and what it would cost you to leave.",
    wait: "The big custom version. A small prototype can test the riskiest part first.",
    caseTitle: "I advised a client against paying me for more",
    caseBody: [
      {
        text: "A custom platform would have meant a lot more work for me. I recommended an established product instead, and the client bought it."
      }
    ],
    action: "Tell Ben what we’re deciding",
    email: startedEmail("We're about to build, buy or bring in AI", "We're about to build, buy or bring in AI."),
    promise:
      "Two lines about the choice will do. Writing is free, and any reasonable email gets an answer from me, even a short one."
  },
  {
    kind: "result",
    id: "still-here",
    from: "one-person",
    situation: "One person holds it all, and they’re still with you",
    heading: "Keep what they know while you can still ask",
    first: "The decisions only they can explain: what was chosen, why, and what was ruled out.",
    wait: "Documenting everything. Start with whatever would stop the business if they were away.",
    caseTitle: "One company’s system can now grow without me",
    caseBody: [
      {
        text: "That person was me. A mid-sized company that connects supply chain to distribution came to depend on a system I built. I turned my working journal into lasting knowledge, and AI could then extend the system without me."
      }
    ],
    action: "Tell Ben who holds it all",
    email: startedEmail("One person holds it all", "One person holds it all, and they're still with us."),
    promise:
      "No names needed, just what they look after. I answer every reasonable email myself, even if my answer is short."
  },
  {
    kind: "result",
    id: "already-gone",
    from: "one-person",
    situation: "The person who knew it all has gone",
    heading: "Not everything they knew is gone",
    first: "What still works, and which parts nobody dares to touch.",
    wait: "Replacing it all. A running system can still tell you a lot about why it was built that way.",
    caseTitle: "I’ve documented a system I didn’t build",
    caseBody: [
      {
        text: "A business ran on an aging system with real flaws. I put a new layer around it, and used AI to explore it and document what it knew. That helped them avoid a massive rebuild for years. The business has since wound down."
      }
    ],
    action: "Tell Ben what they left behind",
    email: startedEmail("The person who knew it all has gone", "The person who knew it all has gone."),
    promise:
      "It’s fine if you can’t explain the system yet. You’ll get an answer from me to any reasonable email, and writing is free."
  },
  {
    kind: "result",
    id: "scattered",
    from: null,
    situation: "Expertise that’s scattered and hard to find",
    heading: "Make what you know easy to find",
    first: "The questions people really ask you, in their own words.",
    wait: "A chatbot. It can only be as good as the material behind it.",
    caseTitle: "My own videos became something people can search",
    caseBody: [
      {
        text: "I’ve made more than 300 violin videos. Now a player can describe a problem, like a bow that keeps bouncing, and find teaching that addresses it."
      }
    ],
    action: "Tell Ben what people can’t find",
    email: startedEmail(
      "Our expertise is scattered and hard to find",
      "Our expertise is scattered and hard to find."
    ),
    promise:
      "One question people keep asking you is a good start. I read and answer every reasonable email myself, even if briefly."
  },
  {
    kind: "result",
    id: "not-sure",
    from: null,
    situation: "Not sure where to start",
    heading: "You can write before you know what’s wrong",
    first: "Whatever costs you most each week it goes on, in customers, money or someone’s time.",
    wait: "Anything that’s annoying but stable.",
    caseTitle: "Three real problems, sorted",
    caseBody: [
      { label: "Fix now:", text: "one in ten payments was failing." },
      { label: "Can wait:", text: "the same system needed an upgrade that could have unsettled it." },
      {
        label: "Leave alone:",
        text: "another client wanted a custom metrics system, and buying one was better."
      }
    ],
    action: "Tell Ben what’s bothering us",
    email: startedEmail("I'm not sure where to start", "I'm not sure where to start, but something isn't working."),
    promise:
      "Describe it the way you’d tell a friend. Any reasonable email gets an answer from me, even a short one, and you owe me nothing for asking."
  }
];

export const CONTACT_PAGE = {
  eyebrow: "Contact",
  heading: "Write to Ben",
  lede: "Two lines are enough. I answer every reasonable email sent to this address myself, even if my answer is short.",
  action: "Start an email",
  promise: "Writing is free and commits you to nothing. If I’m not the right person, I’ll say so.",
  helps: {
    heading: "What helps me most",
    body: "Tell me what’s going on, what your business does and who it’s for. Anything else is optional."
  },
  other: {
    heading: "Anything else",
    body: "Use the same address for company, accessibility, copyright, privacy or educational questions about Ben Chan Tech LLC."
  },
  limits: {
    heading: "What this address isn’t for",
    body: "Please don’t use it for emergencies, urgent security incidents or medical issues. Someone qualified and available right away will serve you better."
  }
} as const;
