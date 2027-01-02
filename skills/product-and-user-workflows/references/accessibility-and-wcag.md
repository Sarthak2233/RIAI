# Accessibility & WCAG 2.2 AA Yardstick

Load when authoring or reviewing interactive UI controls, forms, modals, navigation, contrast, focus, or accessibility claims. **Yardstick only—never claim legal/WCAG compliance from code inspection alone.**

## 1. Non-Negotiable Foundations

| Area | Practical Rule | Frequent Bug |
|---|---|---|
| **Semantic HTML first** | Use `<button>`, `<a href>`, `<label>`, `<fieldset>`, `<main>`, `<nav>`, headings in order; reach for ARIA *only* when native HTML cannot express semantics | `<div onClick={...}>` (invisible to keyboard, Enter/Space, and screen readers) |
| **Keyboard & focus** | Every interactive control reachable via `Tab`; logical order; **never** strip `:focus-visible` outlines (`outline: none`) without a high-contrast replacement (`2.4.11`/`2.4.13` Focus Not Obscured/Appearance) | Mouse-only controls, hidden focus behind sticky headers, deleted focus rings |
| **Target size (`2.5.8`)** | Keep clickable/tappable controls at least **`24 × 24 CSS px`** (larger, e.g., `44px`, preferred for touch/primary actions) with spacing | Tiny icon-only `12px` close/delete buttons |
| **Contrast & color** | Normal text `>= 4.5:1`, large text & essential UI boundaries/icons `>= 3:1`; **never convey meaning by color alone** (add icon/text!) | Pale gray placeholders as labels; red/green-only status dots |
| **Forms & errors** | Every input has an explicit programmatic `<label>` (`htmlFor`/`id`, not placeholder-only!); wire errors with `aria-invalid` + `aria-describedby`, announce async updates via `role="alert"` / `aria-live="polite"` | Placeholder disappears while typing; error toast disconnected from field |
| **Modals / dialogs** | Move focus inside on open, trap focus cleanly, close on `Esc`, return focus to trigger (`<dialog>` or proven library) | Focus escapes behind backdrop; `Esc` does nothing |
| **Redundant entry (`3.3.7`)** | Don't force users to re-type info already entered in the same process unless security/necessity demands | Multi-step checkout re-asking address |
| **Accessible auth (`3.3.8`)** | Allow **paste**, password managers, and non-cognitive alternatives (no blocking Ctrl+V on password fields) | `onPaste={e => e.preventDefault()}` locking out password managers |
| **Motion** | Respect `@media (prefers-reduced-motion: reduce)` for non-essential animations | Forced parallax/spinning loops causing discomfort |

## 2. Verification Limits

- Static JSX/HTML checks catch missing labels/semantics, **not** computed contrast, focus occlusion, or real screen-reader announcements—note manual keyboard + VoiceOver/NVDA + automated axe checks honestly as **not run** when unexecuted.
