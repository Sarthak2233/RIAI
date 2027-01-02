# Threat Modeling, AuthN/AuthZ, Tokens & Webhooks

Load when reviewing authentication, authorization, sessions, JWTs, OAuth/OIDC, webhooks, secrets, or logging boundaries.

## 1. Compact Threat-Path Template

Trace every sensitive path in 1 line before designing controls:
> **`Asset` → `Entry Point` → `Trust Boundary` → `Control / Failure` → `Concrete Fix`**

Example: *`Other tenants' invoices` → `GET /tenants/:tenantId/invoices` → `caller identity vs. requested tenant` → `no authZ check` → `verify authenticated membership/role server-side + explicit column allowlist`.*

## 2. Authentication Mechanism Decision Matrix

| Scenario | Default Choice | Avoid | Key Checks |
|---|---|---|---|
| Same-origin web app (browser UI + API) | **Server-side opaque session cookie** | Putting JWTs in `localStorage` | `HttpOnly`, `Secure`, `SameSite=Lax/Strict`, CSRF defense, rotate session ID on login, expire & revoke server-side |
| Stateless API / service-to-service / mobile | **Short-lived JWT (`<= 15m`) + rotating refresh** | `alg: none`, long-lived unrevocable JWTs | `jwt.verify()` (never `decode`), pinned `algorithms`, mandatory `exp`/`iss`/`aud`, non-empty `sub`, validate role/revocation strategy |
| Third-party login / delegated access | **OAuth 2.1 / OIDC via vetted library** | Hand-rolled OAuth crypto/token exchange | Mandatory **`PKCE`**, `state` (CSRF), `nonce`, **exact redirect URI match**, verify ID token signature + claims |
| Incoming webhooks (Stripe, GitHub, etc.) | **Official SDK verifier on raw body** | Parsing JSON globally first; skipping HMAC | Raw bytes before `express.json()`, HMAC over timestamp+body, `t=` replay tolerance, multiple `v1=` rotation keys, equal-length check before `crypto.timingSafeEqual` |

## 3. Authorization & Multi-Tenant Rules

- **AuthN ≠ AuthZ:** Every protected endpoint checks *who* the caller is **and** whether they may perform *this action* on *this object/tenant* (prevents **IDOR / BOLA**).
- **Fail closed:** Missing role, empty tenant claim, unknown permission, or unset secret throws/denies (`401`/`403` or startup crash)—never defaults open.
- **Role staleness:** Claims inside a JWT stay stale until expiry; verify live DB permissions/revocation for sensitive actions (billing, role changes, account delete).
- **`403` vs. `404`:** Choose deliberately (`404` hides cross-tenant resource existence when enumeration matters).

## 4. Secret, Error & Log Hygiene

- **Separate keys by purpose:** Never reuse API secret keys (`sk_...`) as webhook signing secrets (`whsec_...`) or JWT secrets.
- **One-time tokens:** Password resets, invites, and magic links must be CSPRNG high-entropy, short-lived, stored hashed, and **single-use**.
- **Safe errors & logs:** Never log raw passwords, bearer headers, tokens, signatures, full request bodies, or raw PII/email arrays; return sanitized errors externally and log structured IDs/codes internally.
- **Headers & abuse controls:** Set `Cache-Control: private, no-store` on sensitive/tenant responses; rate-limit login, reset, export, and webhook endpoints.
