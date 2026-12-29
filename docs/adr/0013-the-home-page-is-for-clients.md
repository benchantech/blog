# 0013 — The home page is for clients

**Status:** ACCEPTED
**Decided:** 2026-12-29
**Decision authority:** Captain
**Supersedes:** decision 1 of ADR 0010 (`/` as the public surface of the AI-native company experiment). The rest of ADR 0010 stands.
**Stale when:** Ben stops taking independent client work, gives client work an address of its own, or stops answering every reasonable email sent to the address on the page

---

## Context

`/` was the first thing a prospective client saw, and it was about the company's AI bill. Ben wants one link he can send to someone who may need his help, and wants that link to lead them to write to him, whether or not a job follows.

## Decision

1. `/` is the client page. It opens with a short decision tree that takes a visitor to their own situation: what to look at first, what can probably wait, one matching case, and an email already started.
2. The page has one goal: the visitor writes to Ben. Each result has one main action, and the address is visible and can be copied on every one.
3. Ben answers every reasonable email sent to that address, even briefly. The page promises no speed. `/contact` says the same, and no longer says that replies are not guaranteed.
4. The experiment keeps its page. Everything that stood on `/` is on `/experiments/20-dollar-company`, whole, including the usage meter and the reviewer routes.
5. The header carries the client menu. Every link it carried before is in the footer on every page.
6. No address is removed, renamed or redirected, and no file is deleted.
7. The client pages have their own approval stamp, `approvalState.clientPagesStamp`. Only Ben can make it.
8. Every page has its own title and description. The root layout no longer supplies share text, because the one it supplied put the experiment's title on every page.

## Claims

Cases are Ben's own and name no client. The page states no result, figure or client that Ben has not given. Its Upwork figures are dated on the page, because they will age.

## Consequences

- `content/ai-native-company.ts` is still the experiment's record. `components/company/CompanyOperatingRecord.tsx` renders it.
- `/llms.txt` describes the client work first and points the experiment at its own page.
- The $20 operating constraint is unchanged. The client page calls no AI and needs no new dependency.
- The first screen works without script: the steps are links, and `:target` picks the one to show.

## Guards

- `tests/client-page.test.ts` — every step can be reached, every result has one action and a started email to the one address, the promise names no speed, and no email address other than Ben's is on the page.
- `tests/home-landing.test.ts` — the experiment's record still renders, now on its own page.
- `tests/preserved-surfaces.test.ts` — every link the header used to carry is in the footer.
