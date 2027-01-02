# User Journeys, Complete States & Resilient UX

Load when designing or reviewing forms, flows, lists, destructive actions, submit guards, or locale/currency handling.

## 1. Mandatory State Matrix (Check Every Active Flow)

Trace `Entry → Action → Feedback → Failure / Retry → Undo / Recovery` across these states (skip states genuinely absent):

| State | Minimum Good Behavior | Common Failure |
|---|---|---|
| **Loading** | Stable placeholder/spinner preserving layout size; non-blocking where possible | Blank flash, jumping layout (`CLS`), frozen screen with no feedback |
| **Empty** | Clear explanation + next action (differentiate *"no items yet"* vs. *"no filter matches"*) | Blank void or misleading *"Error"* message |
| **Populated** | Scannable hierarchy, deterministic order, bounded pagination / clear total | Unbounded 1,000-row dump freezing the tab |
| **Partial** | Show what succeeded + clearly flag what failed/is pending | Silently hides missing rows or shows stale partial total as complete |
| **Validation error** | Preserve user input, field-level plain reason *how to fix*, summary focus if long form | Wipes the form or displays raw JSON/schema error codes |
| **Server / network error** | Plain message + safe retry action (no stack traces, SQL, or secrets) | Unhandled rejection, infinite spinner, or fake success toast |
| **Unauthorized / forbidden** | Clear sign-in or permission path (`401` vs. `403`); real check lives server-side | Relying solely on hiding the button in React |
| **Conflict / stale (`409`)** | Refresh affected state and explain what changed | Leaves stale item clickable until manual page reload |

## 2. High-Value Interaction Guards

- **Double-submit prevention:** Combine immediate synchronous client guard (e.g., `useRef` + disabled button with `aria-busy`) **with** server-side idempotency/uniqueness—client guards never protect two tabs or retries.
- **Destructive-action UX:** Prefer **reversible undo / soft-delete** where business rules allow. For irreversible deletes, state the **exact blast radius** in plain words (*"Permanently deletes 42 invoices"*), separate Cancel from primary Danger action, and avoid vague *"Are you sure?"* dialogs.
- **i18n, timezone & currency traps:** Store UTC timestamps + explicit ISO 4217 currency + minor units on the backend; format in UI with `Intl.DateTimeFormat` / `Intl.NumberFormat`. Never hardcode `$`, `MM/DD`, or brittle English string concatenation (breaks word order & pluralization).
