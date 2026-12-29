import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AI_NATIVE_COMPANY, EVIDENCE_LINKS } from "@/content/ai-native-company";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relative: string): string => readFileSync(path.join(repoRoot, relative), "utf8");
const layout = read("app/layout.tsx");

/*
 * THE EXPERIMENT'S RECORD, WHERE IT RENDERS NOW (ADR 0013, 2026-12-29). It
 * stood on `/` until that became the client page. These checks follow it to
 * /experiments/20-dollar-company, and the first one holds that page to it.
 * `/` has its own checks, in tests/client-page.test.ts.
 */
const companyPage = read("app/experiments/20-dollar-company/page.tsx");
const operatingRecord = read("components/company/CompanyOperatingRecord.tsx");

test("the $20 company page renders the whole operating record", () => {
  assert.ok(companyPage.includes("<CompanyOperatingRecord/>"));
  for (const part of ["costRule", "experiment.experiment", "operatingModel", "evidence", "questions", "reviewers", "principle"]) {
    assert.ok(operatingRecord.includes(part), `the operating record lost ${part}`);
  }
});

const REQUIRED_RECORD_DESTINATIONS = [
  "/developer-forward",
  "/developer-forward-lite",
  "/neon",
  "https://yymethod.com",
  "https://yyandme.benchantech.com",
  "https://benchanviolin.substack.com"
] as const;

test("the operating record is driven by the canonical AI-native company content record", () => {
  assert.ok(operatingRecord.includes('from "@/content/ai-native-company"'));
  assert.ok(operatingRecord.includes("AI_NATIVE_COMPANY"));
  assert.ok(AI_NATIVE_COMPANY.heading.includes("$20"));
  /*
   * THE CLAIM, WHEREVER THE RECORD MAKES IT (2026-09-10). This named
   * `costRule.body`, which does not contain the phrase and never did — the
   * "only required AI operating expense" sentence is in the `lede`, and
   * `costRule.body` says the same thing in its own words ("one ChatGPT Plus
   * subscription", "none may become required infrastructure"). The test was
   * asserting a location rather than the claim, so it failed while the claim
   * was being made correctly two fields away.
   */
  assert.ok(
    AI_NATIVE_COMPANY.lede.includes("only required AI operating expense"),
    "the operating record no longer states the one-required-expense claim"
  );
  assert.ok(
    AI_NATIVE_COMPANY.costRule.body.includes("one ChatGPT Plus subscription"),
    "the cost rule no longer names the single subscription it is a rule about"
  );
});

/*
 * THESE TWO NOW CHECK THE CONTENT, NOT THE FILE THE COPY HAPPENED TO SIT IN.
 *
 * Both read `app/page.tsx` as text and asserted the destinations appeared in
 * it. That was true while the links were typed into the renderer, and the
 * requirement it encodes — the home page still exposes these six surfaces — is
 * unchanged. What changed on 2026-09-10 is that the links moved to
 * `content/ai-native-company.ts` with the rest of that page's copy, so a check
 * that greps the renderer now reports a loss where there is none.
 *
 * The destination register is the thing worth keeping, so it is applied to the
 * arrays the page renders, plus an assertion that the page actually renders
 * them. A guard that names a LOCATION goes stale every time content moves; one
 * that names a PROPERTY does not.
 */
test("the operating record preserves the load-bearing public evidence destinations", () => {
  const shipped = new Set([
    ...EVIDENCE_LINKS.map((item) => item.href),
    ...AI_NATIVE_COMPANY.developerForwardLinks.map((item) => item.href)
  ]);
  for (const destination of REQUIRED_RECORD_DESTINATIONS) {
    assert.ok(shipped.has(destination), `the operating record no longer exposes ${destination}`);
  }
  // …and the page renders the arrays, so a destination cannot survive in the
  // content while quietly leaving the screen.
  assert.ok(operatingRecord.includes("EVIDENCE_LINKS"), "the operating record no longer renders the evidence links");
  assert.ok(
    operatingRecord.includes("developerForwardLinks"),
    "the operating record no longer renders the Developer Forward links"
  );
});

test("Developer Forward is preserved as evidence and Lite remains directly reachable", () => {
  assert.ok(AI_NATIVE_COMPANY.developerForward.body.includes("discontinued"));
  assert.ok(AI_NATIVE_COMPANY.developerForward.body.includes("Developer Forward Lite remains available"));
  const hrefs = AI_NATIVE_COMPANY.developerForwardLinks.map((item) => item.href);
  assert.ok(hrefs.includes("/developer-forward"), "Developer Forward is no longer linked from the operating record");
  assert.ok(hrefs.includes("/developer-forward-lite"), "Lite is no longer directly reachable from the operating record");
});

test("the company experiment names evidence and intervention measures", () => {
  assert.ok(AI_NATIVE_COMPANY.experiment.measures.length >= 4);
  assert.ok(AI_NATIVE_COMPANY.experiment.measures.some((item) => item.includes("Captain minutes")));
  assert.ok(AI_NATIVE_COMPANY.experiment.measures.some((item) => item.includes("traceable to real evidence")));
});

test("the root metadata describes the consultant and shares no title of its own", () => {
  assert.ok(layout.includes("title: CLIENT_METADATA.home.title"));
  assert.ok(layout.includes('metadataBase: new URL("https://benchantech.com")'));
  assert.equal(layout.includes("$20"), false, "the experiment's title is back on every page");
  // A share title or description here would be inherited by every page.
  const share = layout.slice(layout.indexOf("openGraph: {"), layout.indexOf("icons: {"));
  assert.equal(/title:|description:|url:/.test(share), false, "the root layout sets share text that every page inherits");
});
