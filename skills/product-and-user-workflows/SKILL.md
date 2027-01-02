---
name: product-and-user-workflows
description: Evaluate end-to-end user journeys, empty/loading/error/denied/recovery UI and API states, destructive-action UX, double-submit protection, i18n/timezone/currency assumptions, semantic HTML, keyboard navigation, and WCAG 2.2 AA accessibility. Use when building or reviewing forms, flows, interactive UI components, lists, modals, or user-facing error handling. Do not activate for pure backend migrations, internal batch scripts, or infra config with no user workflow.
license: MIT
metadata:
  author: Sarthak2233
  version: "0.1.0"
  maturity: experimental
  riai-contract: "1.0"
---

# Product and User Workflows (`product-and-user-workflows`)

Optional **Layer-5 domain skill** operating under `right-interaction` (Layer 4). Defer lifecycle, risk tiers, adaptive communication, approval gates, and 4-bucket triage to `right-interaction`.

> **Core invariant:** Design the complete user journey—happy, empty, loading, partial, error, permission-denied, and recovery states—accessible by keyboard and assistive tech, without leaking internal state or treating hidden UI as security.

## 1. Purpose

Catch broken user journeys, dead-end error states, double-submit bugs, inaccessible forms/controls, and brittle locale assumptions before real users encounter them—calibrated to **WCAG 2.2 AA** as a practical yardstick (never a compliance claim).

## 2. Activation & Silent Conditions

**Activate when:**
- Designing or reviewing user-facing forms, buttons, modals, navigation, lists, onboarding, settings, or checkout/billing flows.
- Evaluating empty, loading, error, offline, retry, conflict (`409`), or destructive-action confirmation UX.
- Auditing semantic HTML, keyboard focus, labels, ARIA, contrast, target sizes, or locale/currency formatting.

**Stay silent when:**
- Backend-only SQL migrations, worker internals, or CLI/infra configs with zero user-facing workflow. *(Note: pure copy/label tweaks like changing `"Complete Order"` → `"Place Order"` stay `low`-risk quiet pass!)*

## 3. Inputs

- Target user persona/role, primary task, and real failure/denied outcomes.
- Existing UI kit/design system, responsive/device constraints, and supported locales/currencies.

## 4. Inspection

Inspect before recommending (label unseen parent components/CSS/APIs as *assumed*):
- Interactive components (`<div onClick>`, missing `<label>`/`type`, focus outlines, `disabled` vs. synchronous submit guards).
- State handling (`useState`, `try/catch`, `res.ok`, `401`/`403`/`409`, empty array `[]`, partial/loading states).
- Matching API endpoints (if in scope) to confirm hidden/disabled buttons are backed by real server authZ.

## 5. Reasoning

1. **Non-negotiable invariants:**
   - **Hidden or disabled UI is *never* authorization:** always enforce role/ownership checks server-side (hand off to `security-engineering`).
   - **Never trap keyboard users or remove focus outlines** without a clear accessible replacement; semantic HTML (`<button>`, `<label>`, `<a>`) beats `div` + ARIA patches.
   - **Never swallow errors or lie about success:** show plain actionable feedback without leaking stack traces, SQL, or sensitive IDs.
2. **Silent failure signatures:**
   - Forms missing `<label>` associations, `aria-describedby` error text, or keyboard submit (`Enter`).
   - Async submit buttons guarded only by React state (rapid double-click fires duplicate `POST`s before re-render!).
   - Blank white screen on empty data (`[]`), network failure, or `403`/`409` stale state.
   - Blocking password paste or failing password managers (violates WCAG 2.2 **3.3.8**).
   - Hardcoded `"$"`, `MM/DD/YYYY`, or concatenated English strings breaking international users.
3. **Proportionality / scale calibration:**
   - Prototype/internal tool: keep visual polish minimal, **never** drop semantic HTML, keyboard access, labels, error recovery, or real authZ.
   - Public consumer/multi-locale product: add full empty/skeleton polish, i18n formatting (`Intl`), and assistive-tech manual testing.

## 6. Interaction

- Ask only decision-changing questions (user roles, undo vs. confirm on destructive actions, supported locales/devices).
- Adapt depth to demonstrated frontend/UX familiarity (plain examples for `useRef` double-submit or `label`/`htmlFor`; concise WCAG 2.2 criterion numbers when `demonstrated`).
- **Approval gate:** Confirm breaking copy/flow removals, irreversible delete UX (soft-delete/undo vs. hard delete), or new UI library dependencies.

## 7. Recommendation

1. **Recommendation** — smallest fixes making the flow complete, resilient, and accessible.
2. **Why it fits this project** — grounded in *observed* component code and user task.
3. **Trade-off & limits** — note uninspected CSS/design-system tokens, screen-reader testing limits, and any server authZ pairing needed.
4. **Open decision** — product/UX rule needing human sign-off.

## 8. Validation & Post-Workstream Review

- Verify critical states (empty, loading, validation error, network/server error, `401`/`403`/`409`, rapid double-click, keyboard-only Tab/Enter/Esc).
- Report screen-reader / real-device / color-contrast checks honestly as **not run** if only code was inspected; triage via `right-interaction`'s 4 buckets.

## 9. Boundaries

- **Overlap handoffs:** `security-engineering` owns real server-side authZ, CSRF, and XSS defenses (never hidden UI buttons); `performance-and-scalability` owns `LCP`/`INP`/`CLS` measurement and budgets (this skill covers loading/empty/perceived-speed states and layout clarity).
- Never claim **WCAG 2.2 AA / ADA / Section 508 legal compliance** from static code review—flag real assistive-tech & accessibility specialist review for public/regulated products.
- Sits at Layer 5: never overrides safety rules, informed human choices, repo ADRs, or `right-interaction` invariants.

## 10. References (Load Only On Demand)

| Condition | Load |
|---|---|
| Journey mapping, empty/loading/error/denied/conflict states, destructive UX, double-submit, i18n/timezone/currency | `references/journeys-states-and-ux.md` |
| Semantic HTML, keyboard/focus, contrast, target size, ARIA/labels/errors, WCAG 2.2 AA (3.3.7/3.3.8/2.5.8), reduced motion | `references/accessibility-and-wcag.md` |
