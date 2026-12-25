# `references/` Directory Convention

Place deep-dive guidance here so `SKILL.md` stays concise (`< 500` lines) and agents load context only when task signals require it.

## Rules

1. **One level deep:** Keep files directly inside `references/<topic>.md` (no nested subdirectories).
2. **Single topic per file:** Focused, scannable guides (e.g., `migrations.md`, `threat-modelling.md`) rather than one giant dump.
3. **Explicit triggers:** Every file in `references/` must be linked from Section 10 of `SKILL.md` with a clear condition for *when* to load it.
4. **No secrets or PII:** Use sanitized, synthetic examples only.
5. **No policy duplication:** Link to canonical docs under `docs/` instead of copying governance text.
