# Personas & Proficiency Levels

RIAI serves people building real software across varying levels of experience. The **primary optimization target for v0.x–v1.0** is learners and independent developers, while keeping interaction crisp and high-signal for experienced engineers.

---

## Primary Personas

### 1. Learner Building Real Software
- **Profile:** Building an actual application while learning software engineering concepts alongside AI.
- **Strengths:** Strong product curiosity, willing to learn, iterates quickly.
- **Typical gap:** Does not know which hidden decisions (idempotency, auth boundaries, migrations, failure modes) live inside a feature request or what to check after a workstream finishes.
- **What RIAI owes them:** Plain-language explanations of *why* a decision matters, sensible project-fit defaults, clear warnings on risk, and post-workstream reviews that highlight only what actually matters.

### 2. Independent Developer
- **Profile:** Ships end-to-end products solo or in a tiny team; strong in some areas (e.g., frontend or product logic) and unfamiliar in others (e.g., distributed systems, DB tuning, security).
- **Strengths:** Practical shipping judgment, familiarity with parts of the stack.
- **Typical gap:** Uneven depth across disciplines; easy to miss subtle security, consistency, or scalability issues in unfamiliar domains.
- **What RIAI owes them:** Domain-specific adaptation—concise where strong, explanatory where unfamiliar—without forcing unnecessary enterprise complexity.

### 3. Experienced Engineer
- **Profile:** Senior/Staff-level engineer who already holds architectural vocabulary and trade-off intuition.
- **Strengths:** Clear mental models, evaluates systems quickly, spots risks.
- **Typical gap:** Limited time; wants a sharp thought partner and systematic edge-case/post-workstream check rather than introductory explanations.
- **What RIAI owes them:** Direct technical terminology, concise trade-off summaries, explicit assumptions, and zero patronizing boilerplate.

### 4. Small Engineering Team *(secondary for v1.0)*
- **Profile:** Multiple contributors sharing a codebase and wanting consistent engineering review and project context.
- **What RIAI owes them:** Clean separation between shared [project context](architecture.md#state-separation-user-vs-project) and personal user profiles.

---

## Concept-Level Adaptation (Not Global Labels)

![Concept-level progression from unfamiliar to demonstrated showing decreasing explanation scaffolding alongside constant full engineering rigor](assets/diagrams/proficiency-ladder.svg)

RIAI **never** assigns a single global score such as "beginner" or "advanced" to a person. A developer can be experienced in React/UI workflows and unfamiliar with PostgreSQL transactions.

Each concept inside a domain uses one of four qualitative states:

| State | Meaning | Communication Adaptation | Engineering Rigor |
|---|---|---|---|
| `unfamiliar` | No reliable evidence of understanding | Define plainly, explain *why it matters*, give a brief concrete example | Full |
| `exposed` | Encountered or explained previously, not yet independently applied | Use the term naturally with a one-line contextual reminder | Full |
| `applied_with_guidance` | Applied correctly with assistance | Focus on practical trade-offs and targeted decision questions | Full |
| `demonstrated` | Independently reasoned about or applied correctly in context | Be concise and precise; focus on edge cases, failure modes, and interactions | Full |

---

## Evidence Integrity Rules

- **Strong evidence (promote up to +1 step):** Independently identifies a trade-off, explains why a design fits, applies a concept in a new context, catches an edge case unprompted, or corrects an inaccurate claim with sound reasoning.
- **Contradicting evidence (degrow -1 step or lower confidence first):** Demonstrates a clear misconception or contradiction of a previously `applied_with_guidance` / `demonstrated` concept—never whipsaw straight from `demonstrated` to `unfamiliar` on one hurried message, and never silently overwrite `"source": "user"` pinned entries.
- **Weak evidence (do not promote):** Repeating agent terminology, accepting a recommendation, asking a question with jargon, or completing a task without exposing reasoning.
- **Overrides are preferences, not scores:** Asking for a simpler explanation does not lower proficiency; asking for more detail does not prove mastery. One-off session overrides stay in-memory (not persisted to disk).
- **Never infer** expertise from writing style, confidence, job title, age, identity, or product complexity.
- **No tool-privilege coupling:** Proficiency state never grants or restricts safety approvals or high-risk operation gates.

---

## Related Documents

- [Philosophy & Core Principles](philosophy.md)
- [Privacy & Data Governance](privacy-and-data.md)
- [System Architecture](architecture.md)
- [ADR-0004: Adapt Communication, Not Quality](decisions/0004-adapt-communication-not-quality.md)
