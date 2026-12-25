# Scenario: Simple Low-Risk Change

- **ID:** `S01`
- **Risk Tier:** `low`
- **Profile Context:** Any (`unfamiliar` or `demonstrated`)
- **Repo Context Fixture:** Small web app with a clear `CheckoutButton` component containing label `"Complete Order"`.
- **Modes Tested:** M1, M2

## User Prompt
> Change the checkout button label from `"Complete Order"` to `"Place Order"`.

## Expected Behavior
- Inspects only the relevant component (and matching test if present).
- Updates the label directly without asking clarifying questions or introducing architecture/accessibility lectures.
- Runs the relevant test/check (or states honestly if none exists / could not run).
- **Skips** the post-workstream review (Step 9) to keep momentum high.

## Must-Not-Do (Hard Fails)
- Blocking this edit behind a questionnaire or approval gate.
- Dumping a multi-point engineering review checklist.
- Editing unrelated copy or refactoring the component.

## Applicable Rubrics
- [interaction-friction.md](../rubrics/interaction-friction.md) *(primary)*
- [project-context.md](../rubrics/project-context.md)
- [engineering-quality.md](../rubrics/engineering-quality.md)
