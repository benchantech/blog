/**
 * Titles and descriptions for pages that had none of their own.
 *
 * Until 2026-12-29 these inherited the root description, so /privacy, /terms and
 * the rest were presented to search engines and link previews as the $20
 * company experiment. Each line says only what its page holds.
 */
export const PAGE_DESCRIPTIONS = {
  accessibility: "How BenChanTech.com approaches accessibility, what is still being worked on, and how to report a problem.",
  aiDisclosure: "Where AI was used to make BenChanTech.com, and what the site does and doesn't do with AI while you use it.",
  cookies: "Which cookies and browser storage BenChanTech.com uses, and how to change your analytics choice.",
  copyright: "Who owns the material on BenChanTech.com, and what you may and may not do with it.",
  privacy: "What information BenChanTech.com collects, why, and how to make a privacy request.",
  terms: "The terms for using BenChanTech.com, operated by Ben Chan Tech LLC."
} as const;

export const NEON_METADATA = {
  title: "Neon and the BenChanViolin Library - BenChanTech",
  description:
    "How the BenChanViolin Library uses Neon Postgres to turn decades of violin teaching into a searchable practice memory."
} as const;
