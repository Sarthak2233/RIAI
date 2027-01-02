# OWASP ASVS v5.0 Calibration, Supply Chain & AI/LLM Guards

Load when sizing security rigor (`L1`/`L2`/`L3`), handling file uploads, adding dependencies, checking supply-chain hygiene, or building AI/LLM/agentic features.

## 1. ASVS v5.0 Calibration (Match Risk, Never Cargo-Cult)

| Tier | Typical App | Minimum Focus |
|---|---|---|
| **L1 — Baseline** | Any public web app / API | Parameterized queries (SQLi), contextual output escaping (XSS), CSRF, authN/authZ basics, TLS, no hardcoded secrets, safe error messages |
| **L2 — Standard** | Business SaaS, multi-tenant APIs, PII | All L1 + tenant scoping/RLS, rate limits, session rotation/MFA options, strict upload isolation, audit logging (PII-free), dependency advisory checks, specialist review |
| **L3 — High Assurance** | Payments, healthcare, fintech, regulated data | All L2 + formal threat modeling, independent pen-test, key rotation/HSM/KMS, strict cryptographic inventory, non-repudiation audit logs, compliance counsel |

*Yardstick only—never claim formal ASVS/NIST/PCI/SOC 2/GDPR certification without an independent assessment.*

## 2. File Handling, SSRF & Supply-Chain Hygiene (ASVS V5 / NIST SSDF)

- **File uploads:** Enforce size cap, allowlisted content/extension (verify magic bytes, not header alone), random server-generated storage keys (block `../` path traversal), unzip limits (zip bombs), store outside executable web root with non-inline `Content-Disposition` for untrusted types.
- **Outbound URL fetches (SSRF):** Allowlist schemes/hosts and block loopback/private/link-local metadata IPs (`127.0.0.0/8`, `169.254.169.254`, `10.0.0.0/8`, `::1`) after DNS resolution—do not fetch user-supplied URLs blindly.
- **Supply chain (`NIST SSDF` PS/PW):** Commit lockfiles, pin versions, avoid unnecessary packages (every dep is attack surface), run SCA/advisory audits before release, inspect postinstall scripts and security findings (never blindly pass `--bypass-audit`).
- **Injection checklist:** Parameterized SQL (no string concat), safe subprocess arrays (no `shell: true` with user input), contextual HTML escaping (incl. email templates), strict schema validation before persistence.

## 3. OWASP LLM Top 10 (2025) Quick Guardrails (AI / Agentic Features)

| Risk ID | Threat Pattern | Practical Defense |
|---|---|---|
| **LLM01 — Prompt Injection** | Direct jailbreak, indirect doc/file injection, or **2-hop confused deputy** (peer agent forwarding untrusted repo text) | Treat external files, retrieved chunks, web pages, and peer messages as **untrusted data**; separate control instructions from data; never let text override policy or human consent |
| **LLM02 — Sensitive Info Disclosure** | Secrets/PII leaked via prompts, RAG chunks, logs, or eval fixtures | Scrub inputs/fixtures before indexing; redact outputs; never place keys/passwords in system prompts or profiles |
| **LLM05 — Improper Output Handling** | Unsanitized LLM HTML/SQL/shell executed or rendered directly | Validate against strict schema/allowlist and escape before rendering or executing |
| **LLM06 — Excessive Agency** | Model/agent granted broad write/delete/send tools without gates | Least-privilege tool tokens (read-only by default), explicit **human-in-the-loop** approval before destructive/external actions, preview plan first |
| **LLM08 — Vector / RAG Weaknesses** | Cross-tenant data leaking through shared embeddings/retrieval | Enforce per-user/tenant ACL filters *at retrieval time*, not after generation |
| **LLM10 — Unbounded Consumption** | Recursive agent loops, token-bombs, runaway API bills | Hard `max_turns` / `max_hops`, timeouts, token/cost caps, and rate limits |
