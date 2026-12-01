# ThikaDAO Blockchain Academy - Product Requirements

**Status:** Draft v0.1 for review
**Date:** 2026-11-30
**Repo:** `ThikaDAO/blockchain-academy` (fork of `andamio-app-template` v2.2.0, unmodified)
**Owner:** ThikaDAO

---

## 0. How to read this

This PRD was written after reading the repo, not from a brief. Two kinds of statements appear:

- **Verified** claims cite a file path in this repo. They are facts about the code as it stands today.
- **Assumed** claims are marked as such. They encode a guess about ThikaDAO's business model and must be confirmed or corrected by the team before build starts.

Section 14 lists everything that needs a decision. Section 5 is the part to argue about; sections 8 and 9 are the part to build.

---

## 1. Summary

ThikaDAO's academy needs one thing: a learner who has never touched a crypto wallet finishes a course, and walks away with a credential an employer can check in a browser without installing anything.

The repo currently delivers the middle of that sentence. It is a working on-chain course, assessment and credential system inherited from the Andamio template. It does not deliver the ends: a catalogue of scheduled cohorts that a stranger can find and join, and a credential that survives leaving the app.

Three gaps dominate:

1. **No cohort model.** Courses have no dates, seats, price, or intake. `CourseContent` is `title`, `description`, `image_url`, `is_public`, `category`, `video_url` (`src/types/generated/gateway.ts:467`). Nothing schedules anything.
2. **No sponsored transactions.** The gateway accepts `sponsor_data` on transaction requests (`src/types/generated/gateway.ts:140`) and the client never sends it. Every learner currently needs a funded preprod or mainnet wallet.
3. **No third-party verification.** `/credentials` (`src/app/(app)/credentials/page.tsx`) requires an authenticated wallet and lists only the holder's own completed courses. There is no public page an employer can open.

Everything else is either already built or is a configuration change.

---

## 2. What the repo actually is

Verified by inspection on 2026-11-30.

| Fact | Evidence |
|------|----------|
| Fork of Andamio app template v2.2.0, 73 commits, upstream history only | `package.json:3`, `git log` |
| Branding is untouched template defaults ("Andamio", "App Template") | `src/config/branding.ts:14-24` |
| Marketing copy is still template Pioneers copy, including a stale "Mainnet launch: February 2026" | `src/config/marketing.ts:104-107` |
| 29 routes, next.js 16 App Router | `src/app/**/page.tsx` |
| 17 on-chain transaction types, all wired | `src/config/transaction-ui.ts:63-100` |
| Auth: CIP-30 wallet, optional social wallet via UTXOS, JWT, wallet-switch logout | `src/env.js`, `contexts/andamio-auth-context.tsx:507` |
| Gateway proxy and SSE proxy run server-side | `src/app/api/gateway`, `src/app/api/gateway-stream` |
| 19 unit test files, no e2e, no component tests | `find src -name '*.test.ts*'` |
| CI runs only API type diffing | `.github/workflows/api-types-check.yml` |
| No deploy workflow, no Dockerfile, no infra as code | repo root |
| No i18n, no analytics (`FEATURES.experimental.analytics = false`), no error monitoring, no email | `src/config/features.ts:86` |
| GitHub issues are disabled on the repo | `gh issue list` error |
| Public course list is the global gateway list, not a curated catalogue | `src/hooks/api/course/use-course.ts:296` |

### Current user-facing surface

```
/                     landing (template hero)
/dashboard            learner + teacher + manager hub
/course               browse all public courses
/course/[id]          course detail
/course/[id]/[mod]    module
/course/[id]/[mod]/[lesson]   lesson
/course/[id]/[mod]/assignment commit to SLT assignment
/credentials          my earned credentials (auth only)
/project, /project/[id], /project/[id]/[task]
/studio/course, /studio/course/[id], /[mod], /teacher, /manage-learners
/studio/project, /[id], /commitments, /draft-tasks, /manage-contributors, /manage-treasury
/editor               Tiptap editor demo
/auth/cli             CLI auth handoff
```

---

## 3. Problem

**For learners.** A Kenyan learner who wants to learn blockchain has to: learn what a Cardano wallet is, install one, acquire ADA, understand transaction fees, mint an access token, then start a course. Every one of those steps loses people. The current onboarding is a crypto funnel, not an education funnel.

**For the academy.** ThikaDAO runs cohorts. Cohorts need a start date, a roster, a teacher who knows who is late, and a certificate at the end. None of that is a course, and none of it is in the app.

**For employers and funders.** "I completed the course" is currently unverifiable outside the app. A partner university, an employer, or a grant reviewer cannot check a credential without installing a Cardano wallet and connecting. On-chain truth exists but is unreachable by the people who would pay for it.

**The one-line problem statement:** the academy can issue provable credentials today, but cannot recruit a non-crypto learner, run a scheduled cohort, or show the proof to anyone outside the app.

---

## 4. Users

| Persona | Who | Job to be done | Today |
|---------|-----|----------------|-------|
| **Prospect** | Student or career switcher in Kenya, phone-first, no wallet | "Is this course for me, when does it start, what does it cost?" | Cannot answer without wallet |
| **Learner** | Enrolled, has a wallet or alias | "Finish this module, get it accepted, claim the credential" | Works (preprod only, needs ADA) |
| **Instructor** | ThikaDAO member teaching a course | "Review 30 submissions this week, tell me who is behind" | Assess queue exists, no cohort view, no SLA |
| **Academy admin** | ThikaDAO ops | "Open a cohort, cap seats, export the roster, chase dropouts" | Not supported |
| **Employer / partner** | Verifies a claimed credential | "Is this real and what did it cover?" | Impossible without wallet |
| **Funder** | Grant or sponsor | "How many learners, completion rate, cost per graduate" | No metrics anywhere |

---

## 5. Product definition

Three pillars. Everything in scope serves one of them.

**A. Learn.** A public catalogue of scheduled cohorts, openable and joinable without prior crypto knowledge.
**B. Prove.** On-chain credentials plus a public verification page that renders in any browser.
**C. Contribute.** Graduates flow into ThikaDAO projects with funded tasks and treasury payouts, which the template already supports end to end.

Pillar C is mostly free. Pillars A and B are the work.

### Product principles

1. **Wallet invisible until it matters.** A prospect sees prices, dates and syllabi without connecting. Wallet appears at the moment of commitment and nowhere earlier.
2. **No learner buys ADA.** Fees are sponsored by the academy for enrolment and credential claim. Budget this explicitly (see 10.4).
3. **Proof lives outside the app.** If a credential cannot be shown to a third party, it is an app feature, not a credential.
4. **ThikaDAO content only.** The app is an academy, not an Andamio directory. Filter the catalogue.
5. **Phone first, 3G first.** Most learners will arrive on a mid-range Android on a metered connection.

---

## 6. Scope

### In (P0, pilot cohort)

| ID | Requirement |
|----|-------------|
| FR-1 | Curated public catalogue with cohort dates and seats |
| FR-2 | Intake without a wallet (name, phone, email) |
| FR-3 | Sponsored enrolment: learner pays no ADA |
| FR-4 | WhatsApp/email confirmation and reminders |
| FR-5 | Cohort workspace for instructor and admin |
| FR-6 | Public credential verification page |
| FR-7 | Branding pass: ThikaDAO identity, no template residue |
| FR-8 | Analytics and error monitoring |
| FR-9 | Deployment pipeline, preprod then mainnet |

### Next (P1, first paid or public cohort)

| ID | Requirement |
|----|-------------|
| FR-10 | Fees: M-Pesa and card collection, entitlement, refunds |
| FR-11 | Roster and outcome export for funders |
| FR-12 | Batch assessment with deadline enforcement |
| FR-13 | Credential share card (image) and LinkedIn-shaped metadata |
| FR-14 | Cohort-scoped notifications (start, assessment result, credential issued) |

### Later (P2)

| ID | Requirement |
|----|-------------|
| FR-15 | Swahili localisation |
| FR-16 | Employer-facing talent view (graduates opt in) |
| FR-17 | Offline lesson cache for low-connectivity campuses |
| FR-18 | Multi-tenant: other DAOs run cohorts on the same deployment |

### Out of scope

- Native mobile app. Web on phone is the surface.
- Learner-facing fiat on-ramp or custodial wallet.
- KYC/AML flows (revisit if FR-10 collects fiat; see open question OQ-4).
- Governance token, DAO voting, on-chain course governance.
- Rebuilding the assessment engine, TX state machine, or editor. Reuse them.

---

## 7. Functional requirements

Each requirement states the behaviour and the acceptance check. "Reuse" points at what already exists.

### 7.1 Catalogue (FR-1)

- Course list shows only courses curated by ThikaDAO, defined by a list of `course_id` values in config or a small server table.
- Each card shows: title, one-line outcome, level, duration in weeks, next cohort date, seats remaining, price (or "Free"), language.
- Course detail shows syllabus: modules and their SLTs, prerequisites, instructor alias and bio, cohort schedule, what the credential proves.

**Acceptance:** a prospect on a phone, with no wallet, can go from landing page to a course page showing date, price and seats in two taps and under 5 seconds on throttled 3G. No wallet prompt appears.

**Reuse:** course list and detail data already fetched (`src/hooks/api/course/use-course.ts`). **Missing:** filter, cohort metadata, price, seats.

### 7.2 Intake without a wallet (FR-2)

- "Reserve a seat" form collects name, phone, email, and optionally prior experience. Stores off-chain, keyed to the cohort.
- Reserving does not create a wallet. A wallet is created or connected only when a module is started.
- If no cohort is open, the form captures a waitlist entry with the same fields.

**Acceptance:** a prospect with no wallet leaves a reservation, receives confirmation, and appears in the admin roster as `reserved`.

**Missing entirely.** Needs a store (see 10.2) and a notification path (7.4).

### 7.3 Sponsored enrolment (FR-3)

- Enrolment transaction (access token mint, assignment commit) is submitted with `sponsor_data` so the academy's sponsorship tank pays fees.
- Learner sees "No fees. ThikaDAO covers this." at the commit button.
- If sponsorship is exhausted or refused, the UI degrades to a normal fee-paying transaction with a clear message, and the admin is alerted.
- Social/embedded wallet path enabled (`NEXT_PUBLIC_WEB3_SDK_PROJECT_ID`) so a learner without a browser wallet can create one from Google or email.

**Acceptance:** a brand-new learner with zero ADA completes access token mint and first assignment commit end to end.

**Reuse:** the TX state machine, `useTransaction`, `useTxStream`, recovery from pending registrations (`src/lib/pending-tx-registrations.ts`, `src/components/providers/recover-pending-transactions.tsx`). **Missing:** `sponsor_data` is present in generated types (`src/types/generated/gateway.ts:140`) and never sent by the client. This is the single highest-leverage change in the PRD.

### 7.4 Communications (FR-4, FR-14)

- Transactional messages on five events: reservation confirmed, cohort starts in 48h, assessment result, credential issued, cohort ended without completion.
- Channels: email and WhatsApp, with phone as primary for the Kenyan audience.
- Templates are plain text, one action per message.

**Acceptance:** every event fires exactly once per learner per cohort, and a failed send is retried and visible to admin.

**Missing entirely.** No mail or messaging dependency exists in the repo.

### 7.5 Cohort workspace (FR-5, FR-12)

- A cohort record: course, start and end date, capacity, instructor, mode (online or onsite with venue), language, status (draft, open, running, closed).
- Admin view: roster with columns for reserved, enrolled, modules completed, assessment pending, credential claimed, last activity. Sortable and exportable.
- Instructor view: this cohort's submission queue only, with age of each submission and a target turnaround.
- Batch actions: accept or refuse multiple submissions in one transaction (`COURSE_TEACHER_ASSIGNMENTS_ASSESS` already accepts `assignment_decisions[]`, `src/types/generated/gateway.ts:133`).

**Acceptance:** instructor clears 30 submissions across two modules in under 15 minutes without leaving the cohort view.

**Reuse:** `/studio/course/[id]/teacher` with `PendingAssessmentsSummary`, `manage-learners`, assess transaction type. **Missing:** cohort scoping, batch UI, SLA tracking, export.

### 7.6 Public credential verification (FR-6)

- Route `/verify/[credentialId]`, public, no auth, no wallet, no JavaScript required to read the facts.
- Shows: holder alias, course title, modules covered (or SLTs), instructor, issue date, on-chain asset ID and policy, transaction link on Cardanoscan.
- Renders a fallback card if the indexer is unavailable, using the on-chain ID and a "check on chain" link rather than a 404.
- `/credentials` links to it, with copy-to-clipboard and a share image.

**Acceptance:** an employer opens a shared link on desktop and confirms the credential is genuine in under 10 seconds without any wallet software.

**Missing entirely.** This is the requirement most likely to be cut and most costly to cut. A credential nobody checks is a badge.

### 7.7 Branding and identity (FR-7)

- `BRANDING` set to ThikaDAO: name, tagline, description, logo set, favicon, OG image (`src/config/branding.ts`).
- `MARKETING` rewritten for the academy: hero, three value statements, course CTA, no Pioneers copy.
- Delete template residue: the "Preprod Pioneers Preview" badge, the playground explanation, the February 2026 mainnet timeline (`src/config/marketing.ts:17-30, 84-107`).
- Prune the image host allowlist in `next.config.js:30-70` to hosts ThikaDAO actually uses. `img.freepik.com`, `giphy`-adjacent and similar entries are SSRF surface with no product need.
- Theme tokens: primary and accent in `src/styles/globals.css`, semantic only, per `AGENTS.md`.

**Acceptance:** no string in the rendered app refers to Andamio as the product. `grep -ri "app template" src/ public/` returns nothing user-facing.

### 7.8 Analytics and monitoring (FR-8)

- Funnel events: catalogue view, course view, reservation, wallet created, access token minted, module started, assignment committed, assignment accepted, credential claimed, verification page viewed.
- Error monitoring for client and server, with the transaction hash attached to failures.
- A weekly cohort report: reserved, enrolled, active, completed, claimed, assessed median turnaround.

**Acceptance:** after the pilot, the question "how many of the 20 reserved learners actually claimed a credential, and where did the other 14 stop" is answerable in one query.

**Missing entirely.** `FEATURES.experimental.analytics` is `false` and there is no provider.

### 7.9 Deployment (FR-9)

- Two environments: staging on preprod, production on mainnet, each with its own gateway key and access token policy ID (`src/env.js`, `.env.example:52-60`).
- CI extends beyond `api-types-check.yml`: typecheck, lint, unit tests, build on every PR.
- The gateway API key is server-side only and never reaches the client. Confirm the proxy in `src/app/api/gateway` is the only consumer.
- A rollback path that does not require a redeploy.

**Acceptance:** a merge to `main` reaches staging without a human, and promotion to production is one explicit action.

### 7.10 Payments (FR-10, P1)

Only if cohorts are paid. Collect in KES, issue an entitlement tied to the reservation or wallet alias, reconcile against the cohort roster, and define a refund policy before writing code.

**Acceptance:** a learner pays KES 5,000 by M-Pesa, receives a receipt, and appears as `paid` in the cohort roster. A refund issued from the admin view marks the reservation `refunded` and revokes the entitlement without touching the on-chain credential.

**Reuse:** none. **Missing:** all of it, plus a payment provider integration and a reconciliation job.

**Decision required (OQ-4).** Collecting fiat for education in Kenya is a different regulatory posture than a free DAO programme. Confirm with counsel before building, and before promising prices on the landing page.

### 7.11 Reporting (FR-11, P1)

CSV export per cohort: alias, registration date, modules completed with dates, assessment outcomes, credential ID, verification link. One file a funder can open.

**Acceptance:** an admin downloads a cohort CSV and the row count equals the roster count, with no wallet connected and no manual joining of two exports.

**Reuse:** numeric data already derived in `use-treasury-report.ts` and the dashboard summaries. **Missing:** the export itself and a report surface.

### 7.12 Later (P2), specified to one check each

- **FR-13 Credential share card.** Rendered image of the credential with holder, course, date and verification URL. Acceptance: the image contains a working link and renders correctly on LinkedIn's preview.
- **FR-15 Swahili.** Locale switch on learner-facing routes. Acceptance: a learner completes module one in Swahili with no untranslated string visible.
- **FR-16 Employer view.** Opted-in graduates browsable by skill and credential. Acceptance: an employer finds a graduate by course and opens their credential without a wallet.
- **FR-17 Offline lessons.** Cached module content for campus sessions. Acceptance: module text renders after the network is disabled past the first load.
- **FR-18 Multi-tenant.** Other DAOs run cohorts on the same deployment. Acceptance: two organisations see disjoint catalogues and rosters.

---

## 8. What you already have (do not rebuild)

This is the expensive part of the template and it works.

| Capability | Where |
|-----------|-------|
| Wallet auth, JWT session, wallet-switch logout | `contexts/andamio-auth-context.tsx`, `lib/andamio-auth.ts` |
| Access token mint, V1 to V2 migration | `GLOBAL_GENERAL_ACCESS_TOKEN_MINT`, `src/app/migrate` |
| Course authoring: create, teachers, modules, SLTs | `src/app/(studio)/studio/course/**` |
| Rich text module editor with markdown paste, images, tables | `src/components/editor/**` |
| Learner flow: my learning, module view, lesson view | `src/components/learner/**` |
| Prerequisite unlocking by earned credentials | `hooks/api/course/use-student-completions-for-prereqs.ts` |
| Assignment commit, update, evidence hashing | `COURSE_STUDENT_ASSIGNMENT_*`, `lib/assignment-status.ts` |
| Teacher assessment queue | `/studio/course/[id]/teacher`, `PendingAssessmentsSummary` |
| Credential claim, on-chain | `COURSE_STUDENT_CREDENTIAL_CLAIM` |
| Projects: tasks, drafts, commitments, contributors, blacklist | `/studio/project/**`, `hooks/api/project/**` |
| Treasury: fund, report, qualified contributors | `manage-treasury`, `use-treasury-report.ts` |
| 17-type TX state machine with SSE, polling fallback, crash recovery | `hooks/tx/**`, `stores/tx-watcher-store.ts` |
| In-app feedback to GitHub issues | `src/app/api/feedback/route.ts` |
| Design system, icons, semantic tokens | `src/components/andamio`, `src/config` |

Pillar C (graduates contribute to funded work) is a configuration exercise, not a build.

---

## 9. Gap ranking

Ordered by learner impact per unit of work.

| # | Gap | Why it matters | Size |
|---|-----|----------------|------|
| 1 | Sponsored transactions | Removes the ADA wall between a curious learner and module one | S |
| 2 | Curated catalogue + cohort metadata | Without it the app is a directory of strangers' courses | M |
| 3 | Public verification page | Makes the credential worth claiming | S |
| 4 | Branding and copy pass | The app currently says it is someone else's template | S |
| 5 | Deploy pipeline and mainnet config | Nothing ships today | S |
| 6 | Cohort roster and instructor view | Assessment becomes an operation instead of a DM | M |
| 7 | Analytics and error monitoring | No pilot is interpretable without it | S |
| 8 | Onboarding without a wallet (intake) | Lets a stranger reserve a seat | M |
| 9 | Notifications | Attendance and claim rates depend on them | M |
| 10 | Payments | Revenue, but a regulatory question first | L |

Suggested pilot sequence: 4, 5, 1, 2, 3, 7, then 6 and 8, then 9. Payments only after OQ-4 is answered.

---

## 10. Non-functional requirements

**10.1 Network and cost.** Mainnet transactions cost real ADA. Every learner action is a transaction. Budget sponsorship per learner: access token mint, one commit per module, one credential claim. Publish the per-learner cost internally before the first paid cohort.

**10.2 Data store.** Cohorts, reservations, notifications and analytics events do not fit the gateway's domain model. This needs a database the academy owns (Postgres or similar) plus a server-side layer. The repo has no database today; tRPC exists with a single example router (`src/server/api/routers/example.ts`). Decide this before FR-1 and FR-2, because it determines the shape of everything downstream.

**10.3 Latency and confirmation.** The gateway updates its database roughly 30 seconds after on-chain confirmation. `confirmed` is not terminal; only `updated` is. Any cohort roster that shows completion must respect that, or instructors will chase ghosts.

**10.4 Reliability.** Cardano transactions expire after two hours. Recovery from pending registrations already exists and must stay wired into the cohort flow.

**10.5 Security.** The gateway API key is billable and server-side. The feedback route uses an in-process rate limiter that resets on restart and does not coordinate across instances (`src/app/api/feedback/route.ts:14-16`); anything learner-facing must not repeat that pattern. Learner PII (phone, email) is collected under FR-2 and needs a retention policy and a deletion path.

**10.6 Accessibility and bandwidth.** WCAG 2.1 AA. Target LCP under 2.5s on throttled 3G on a mid-range Android. No autoplaying video on course pages. Images sized and lazy-loaded.

**10.7 Language.** English for P0, Swahili in P2. Avoid idioms that assume a Nairobi technical audience.

**10.8 Compliance.** If fees are collected, Kenyan payment and virtual asset rules apply. Confirm scope with counsel. Free education with donated sponsorship is a materially simpler posture.

---

## 11. Metrics

Pilot cohort health, in priority order:

| Metric | Definition | Pilot target (assumed) |
|--------|-----------|------------------------|
| Reservation to enrolment | Reserved learners who mint an access token | 60% |
| Time to first commit | Median minutes from first visit to first assignment commit | under 10 |
| Module completion | Modules completed / modules opened | 70% |
| Assessment turnaround | Median hours from submission to decision | under 48 |
| Claim rate | Credentials claimed / assignments accepted | 85% |
| Cohort completion | Learners who finish all modules | 50% |
| External verification | Verification page views from non-app referrers | establish baseline |
| Cost per graduate | Sponsorship plus ops hours / credentials claimed | establish baseline |

The pilot's job is to produce these numbers. Treat any target above as a hypothesis to replace, not a promise.

---

## 12. Milestones

| Milestone | Contents | Exit criterion |
|-----------|----------|----------------|
| **M0 Branded deployment** | FR-7, FR-9 on preprod, curated course list, analytics skeleton | A ThikaDAO-branded app with one real course on a public URL |
| **M1 Pilot cohort** | FR-1, FR-2, FR-3, FR-5, FR-6 with 15 to 25 learners, sponsored | Pilot completes, metrics captured, one external credential checked |
| **M2 Public launch** | Mainnet, notifications, export, copy finalised | First publicly advertised cohort is open for reservation |
| **M3 Sustainability** | Payments, employer view, multi-cohort ops | Revenue decision executed |

M0 is roughly two weeks of work for one developer familiar with the codebase. M1 adds four to six weeks. These are order-of-magnitude, not commitments.

---

## 13. Risks

| Risk | Effect | Mitigation |
|------|--------|-----------|
| Gateway dependence | Andamio is pre-1.0 and billable; a breaking change blocks everything | Pin generated types, run `api-types-check.yml` as a gate, keep the proxy layer thin |
| Beta SDK chain | `@meshsdk/core` beta, `@meshsdk/react` 2.0 beta, Next 16 (`package.json:28-91`) | Freeze upgrades during a cohort, upgrade between cohorts |
| Wallet UX for non-crypto learners | Enrolment conversion collapses | Sponsorship plus social wallet, measured as a funnel metric |
| Assessment bottleneck | Learners wait, drop out | Cohort queue view, batch assess, published turnaround |
| Credential without demand | Badges nobody asks for | Recruit two employer or university validators before M2 |
| Sponsorship budget overrun | Enrolment fails mid-cohort | Per-learner cost model, spend alert, graceful fee fallback |
| Pitch exceeds evidence | Publicity for a pilot that has not run | No public claims about outcomes before M1 numbers exist |

---

## 14. Open questions

Answers change the scope materially. Blocking ones are marked.

1. **OQ-1 (blocking).** Is this app the academy for ThikaDAO's own cohorts, or a white-label platform other DAOs will use? P0 assumes the former; FR-18 covers the latter.
2. **OQ-2 (blocking).** Are cohorts free, sponsored, or paid? Determines FR-10, the landing copy, and the compliance posture.
3. **OQ-3 (blocking).** Which network and when? Preprod only for the pilot, or mainnet at M1?
4. **OQ-4 (blocking if paid).** Has anyone taken a view on Kenyan virtual-asset and payments regulation for collecting course fees? Confirm before building F.
5. **OQ-5.** Who are the instructors, and how many hours a week can they assess?
6. **OQ-6.** Is there an existing ThikaDAO brand (logo, colors, name in Swahili) or does FR-7 start from scratch?
7. **OQ-7.** Which courses exist or are planned? A catalogue with no courses is a landing page.
8. **OQ-8.** Is there a partner employer, university or funder who will verify credentials? This is the demand test for FR-6.
9. **OQ-9.** Where does the data live? Decide 10.2 before FR-1 and FR-2 are built.
10. **OQ-10.** Who operates the academy day to day, and do they have a wallet?

---

## 15. Appendix: verified onboarding path today

What a learner must do right now, from a cold start:

```
1. Install a Cardano wallet extension (Nami, Eternl, Lace)
2. Create or import a wallet, securely store the seed phrase
3. Acquire ADA (exchange, or faucet on preprod)
4. Visit the app, connect wallet, sign a nonce
5. Mint an access token (transaction, fee)
6. Find a course in a global list of every public Andamio course
7. Open a module, read the assignment
8. Commit to the assignment (transaction, fee, stake locked)
9. Wait for a teacher to assess a submission
10. Claim the credential (transaction, fee)
11. Show the credential to someone, who cannot check it
```

Steps 1, 2, 3, 6 and 11 are product failures, not user failures. That is the PRD.
