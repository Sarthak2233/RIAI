# Right Interaction with AI
## Full Implementation Plan, Technical Roadmap, Release Strategy, and Acceptance Checkpoints

**Document status:** Proposed implementation blueprint  
**Plan version:** 1.0  
**Created:** 25 December 2026  
**Product type:** Open-source, agent-agnostic engineering interaction framework distributed primarily as Agent Skills  
**Primary distribution goal:** Installable into supported coding agents through a single command using the existing Skills ecosystem  
**Planning assumption:** One primary maintainer with occasional contributors; estimates are directional and should be recalibrated after the repository and first prototype exist.

---

# 0. Executive Summary

Right Interaction with AI (RIA) is an open-source framework that helps people collaborate with AI coding agents more effectively while preserving strong engineering standards.

The central problem is not simply that users need better prompts. The deeper problem is that users often do not know which technical questions, architectural concerns, risks, constraints, and trade-offs are hidden inside the feature they are asking an AI agent to build.

A capable agent may fulfil a request while leaving important considerations unexplored. The user may not know enough computer science or software engineering vocabulary to challenge the approach, identify missing requirements, or ask the next important question. The result can be code that appears complete but is poorly aligned with the wider project, its users, its operating environment, or its likely future needs.

RIA addresses this through three cooperating systems:

1. **Engineering Intelligence** — maintains consistent engineering expectations and guides the agent through relevant technical reasoning.
2. **Project Intelligence** — encourages the agent to understand the actual repository, architecture, constraints, conventions, and user workflows before recommending implementation choices.
3. **Adaptive Interaction** — adapts the agent's communication to the user's demonstrated technical understanding without lowering engineering quality.

The first product should be a portable collection of standards-based agent skills. It should not initially be a hosted platform, a model, a full agent, or an elaborate custom CLI.

The first public experience should be close to:

```bash
npx skills add <owner>/right-interaction --skill right-interaction
```

The exact repository owner and skill names will be selected when the project is created. The command above is a proposed installation shape, not a live package or repository.

The first version should work without a remote service, API key, account, database, or custom runtime. It should use the existing Agent Skills format, with a carefully scoped core skill and optional supporting reference files. A profile file may later provide best-effort persistence where an agent can access local files. A dedicated runtime should be considered only after compatibility testing demonstrates that portable instructions and local state are insufficient.

## Recommended implementation size

Use **18 implementation phases**, grouped into **10 major release checkpoints**:

| Release checkpoint | Target version | Phases | Main outcome |
|---|---:|---:|---|
| Product definition | `0.0.1` | 0–1 | Mission, boundaries, user problem, architecture principles |
| Repository foundation | `0.1.0` | 2–3 | Repository structure, skill contract, validation and contribution standards |
| Core interaction alpha | `0.2.0` | 4–5 | Installable core skill and consistent interaction protocol |
| Adaptive communication alpha | `0.3.0` | 6–7 | User proficiency model and optional local profile |
| Project-aware engineering | `0.4.0` | 8–9 | Project context and initial engineering skill library |
| Quality and compatibility beta | `0.5.0` | 10–11 | Skill orchestration, evaluation suite, compatibility matrix |
| Public beta | `0.8.0` | 12–14 | Installation documentation, pilot feedback, stable beta package |
| Release candidate | `0.9.0` | 15 | Freeze scope, resolve release blockers, migration and security review |
| General availability | `1.0.0` | 16 | Stable framework, documented support policy and reproducible releases |
| Post-1.0 expansion | `1.1+` | 17 | Optional runtime/CLI decision, community packs and governance |

A phase is a body of work. A release checkpoint is a point at which the project is demonstrably usable and has met a stated quality bar. Do not publish a version merely because a phase has ended.

## High-level effort estimate

For one primary maintainer working part-time, with technical writing, TypeScript/Node tooling, testing and release work included, a reasonable planning range is **16–28 calendar weeks** to reach a credible `1.0.0`. This is not a promise or a delivery date. A maintainer working full-time may compress the calendar, while broad agent compatibility, external reviews, or a sophisticated runtime will extend it.

An approximate effort allocation is:

| Workstream | Estimated person-days |
|---|---:|
| Product definition and architecture | 5–8 |
| Repository and skill standards | 4–7 |
| Core interaction skill | 6–10 |
| Adaptive proficiency model and profile | 8–14 |
| Project context and engineering skills | 10–18 |
| Evaluation and compatibility | 8–14 |
| Documentation, pilot and releases | 7–12 |
| **Total to v1.0** | **48–83 person-days** |

The estimate intentionally excludes building a hosted dashboard, user accounts, team administration, a cloud profile service, or a general-purpose coding agent. Those would be separate products or later extensions.

---

# 1. Product Definition

## 1.1 Product vision

Make high-quality engineering reasoning more accessible to anyone building software with AI coding agents, regardless of their current technical experience.

RIA should help agents:

- Understand what the user is actually trying to accomplish.
- Discover important decisions hidden inside a seemingly simple request.
- Inspect relevant project context before giving technical recommendations.
- Identify risks, constraints, assumptions, and trade-offs proportionate to the task.
- Explain unfamiliar concepts in language the user can understand.
- Adapt communication as the user demonstrates understanding over time.
- Challenge technically inappropriate requests respectfully and explain better alternatives.
- Review completed work for meaningful omissions without generating irrelevant checklists.
- Preserve user agency over product direction and consequential decisions.

## 1.2 Mission statement

> Right Interaction with AI helps people build software with AI agents by making sound engineering reasoning accessible, adaptive, contextual, and understandable — without compromising engineering quality.

## 1.3 The defining invariant

**Adapt the explanation, not the engineering standard.**

A beginner and an experienced engineer should receive the same underlying quality of engineering. Their experience level may change:

- Vocabulary and terminology.
- Explanation length and depth.
- Use of analogies and examples.
- Amount of background explanation.
- Presentation of trade-offs.
- Whether a concept needs to be introduced or can be discussed directly.

Their experience level must not reduce:

- Security expectations.
- Data integrity requirements.
- Reliability considerations.
- Testing expectations.
- Privacy protections.
- Correctness requirements.
- Maintainability standards.
- Respect for user workflows.

## 1.4 Three-system architecture

### A. Engineering Intelligence

Defines what sound engineering reasoning requires. It contains principles, review methods, risk triggers, domain knowledge and implementation-quality expectations.

### B. Project Intelligence

Defines how the agent should understand the particular software project. It encourages inspection of architecture, dependencies, conventions, workflows, data models, deployment assumptions and existing constraints. It must not pretend to know a project without inspecting it.

### C. Adaptive Interaction

Defines how the agent should communicate with the current user. It infers topic-specific understanding from evidence, adapts the explanation style and provides controls for the user to override or reset the adaptation.

These systems should cooperate but remain conceptually separate. A user's proficiency profile is not a substitute for project context. Project architecture is not a substitute for engineering principles.

## 1.5 Primary users

1. **Learners building real software** — users learning software engineering while using AI agents to create a real application.
2. **Independent developers** — users who know some technologies but lack experience across every engineering discipline.
3. **Experienced developers** — users who want concise, technically precise collaboration and fewer unnecessary explanations.
4. **Small engineering teams** — teams that want consistent engineering review and shared project-level guidance.

The initial product should optimize for the first two groups while remaining useful to experienced developers.

## 1.6 Primary use cases

- Turning a broad feature request into a context-aware implementation plan.
- Discovering hidden engineering decisions before coding.
- Explaining why an approach is recommended.
- Adapting the explanation to the user's demonstrated knowledge.
- Reviewing an implementation after a workstream.
- Identifying whether a task introduces security, reliability, data, performance or scalability implications.
- Avoiding premature complexity while still identifying decisions that matter now.
- Helping users build technical understanding through normal development rather than constant quizzes.

## 1.7 Explicit non-goals for v1.0

Do not attempt to build all of the following in the first release:

- A replacement for Claude Code, Codex, Cursor, OpenCode or another coding agent.
- A new foundation model or model fine-tuning pipeline.
- A hosted user-profile service.
- A team analytics or employee-monitoring product.
- A full learning-management system or computer science course platform.
- An automatic architecture generator that makes all decisions without user input.
- A universal checklist that runs after every small change.
- An autonomous agent that commits, deploys, migrates production data or performs destructive operations without approval.
- A custom installer that duplicates the existing skills ecosystem before its limitations are proven.

---

# 2. Core Product Principles and Behavioural Contracts

These principles should be written into the core skill and used as review criteria for every later skill.

## 2.1 Intent before implementation

The agent should distinguish the user's desired outcome from the user's suggested implementation.

Example:

- User intent: customers should receive an order-shipped notification.
- Proposed implementation: send an email inside the HTTP request handler.
- RIA behaviour: understand the outcome, inspect the current system, identify delivery and failure requirements, then explain whether synchronous or asynchronous processing is appropriate.

The agent should not blindly replace user intent with its own product ideas. It should make the distinction visible when it affects the solution.

## 2.2 Context before recommendation

Before proposing a material technical change, inspect the relevant project context when tools permit:

- Existing modules and boundaries.
- Frameworks and versions.
- Existing abstractions and conventions.
- Data model and migration approach.
- Authentication and authorization model.
- Existing queues, caches, workers or external integrations.
- Test coverage and test commands.
- Deployment and runtime constraints.
- Relevant documentation and project-specific instructions.

If the agent cannot inspect something, it must say so and treat it as an assumption.

## 2.3 Engineering responsibility over literal instruction following

The agent should respectfully challenge an instruction when it is unsafe, fragile, inconsistent with project constraints, or likely to create avoidable technical debt.

It should:

1. State the concern plainly.
2. Explain the consequence in user-appropriate language.
3. Offer a practical alternative.
4. Distinguish blockers from optional improvements.
5. Leave product and architectural decisions with the user when they are consequential.

## 2.4 Risk-proportionate reasoning

Not every change needs a full architecture review. A typo fix should not trigger a distributed-systems analysis. A payment workflow, authentication redesign or destructive data migration deserves deeper scrutiny.

The agent should scale analysis according to:

- User impact.
- Security and privacy sensitivity.
- Data loss potential.
- Financial or operational consequences.
- Change size and reversibility.
- Number of affected components.
- Concurrency and integration complexity.
- Uncertainty in requirements or project context.

## 2.5 Explain without interrupting

RIA should teach in context, not turn normal development into a lecture or examination.

- Explain a concept when it is necessary to make a decision understandable.
- Use a short analogy when it improves comprehension.
- Expand only when the user asks or when the concept is consequential.
- Do not quiz users by default.
- Do not force the user to learn terminology before implementation can proceed.
- Offer deeper learning as an optional path, not a mandatory gate.

## 2.6 Preserve user agency

The agent may recommend, challenge, and explain. It should not silently make high-impact product decisions on behalf of the user.

Require clear user authorization for actions such as:

- Destructive database migrations or data deletion.
- Production deployment or infrastructure changes.
- Changes to authentication, authorization or payment behaviour with material risk.
- Irreversible external operations.
- Changes that materially alter the product experience or business rules.

## 2.7 Avoid overengineering

Engineering quality does not mean choosing the most sophisticated architecture.

RIA should prefer the simplest approach that adequately satisfies current needs and known constraints while leaving sensible room for future change. It should explain when a more advanced design is justified and what evidence would trigger revisiting the simpler design.

## 2.8 Separate facts, assumptions and recommendations

Material recommendations should distinguish:

- **Observed:** confirmed from code, tests, configuration or user statements.
- **Assumed:** plausible but not yet verified.
- **Recommended:** a proposed path based on current information.
- **Open decision:** a trade-off that requires user input.

This is essential to avoid confident-sounding but unsupported architecture advice.

---

# 3. Distribution Strategy and Agent Skills Compatibility

## 3.1 Use the existing Agent Skills ecosystem first

The initial delivery format should be a standards-compatible skill directory containing a `SKILL.md` file and optional supporting folders such as `references/`, `scripts/` and `assets/`.

The current Agent Skills specification describes a skill as a directory with a required `SKILL.md`, YAML frontmatter containing at least a `name` and `description`, and optional supporting files. The body contains the instructions loaded by the agent. Supporting references should be split into focused files and loaded when needed rather than placing all material in one enormous skill file.

Reference:

- Agent Skills specification: https://agentskills.io/specification

## 3.2 Initial installation experience

The preferred first command should use the existing `skills` CLI:

```bash
npx skills add <owner>/right-interaction --skill right-interaction
```

For a collection of optional skills, the user may install selected skills using repeated `--skill` flags where supported by the CLI:

```bash
npx skills add <owner>/right-interaction \
  --skill right-interaction \
  --skill engineering-review \
  --skill database-engineering
```

A repository-wide install can be offered when appropriate, but the default should be a small core installation rather than installing every domain pack.

Reference:

- Skills CLI command reference: https://github.com/vercel-labs/skills/blob/main/docs/commands.md
- Vercel Agent Skills documentation: https://vercel.com/docs/agent-resources/skills

The existing CLI supports repository and local-source installation, skill selection, project/global scope and other management capabilities. Verify the exact flags and behaviour against the CLI release used at implementation time; do not hard-code assumptions from this plan.

## 3.3 Why not build `npx right-interaction install` immediately?

A custom installer creates ongoing responsibilities:

- Agent detection and directory mapping.
- Agent-specific install conventions.
- Upgrade and removal behaviour.
- Symlink versus copy strategy.
- Cross-platform filesystem handling.
- Version locking and rollback.
- Conflict detection with existing skills.
- Support for new agents and changed paths.

The existing Skills CLI already solves much of the distribution problem. RIA should focus its early engineering effort on interaction quality and skill effectiveness.

A branded CLI can be considered after v1.0 if it provides meaningful value beyond wrapping `npx skills add`.

## 3.4 Compatibility policy

Do not claim that all skills work identically across every coding agent. Agent support varies in:

- Skill discovery location.
- Whether supporting files can be read.
- Whether the agent can write local profile files.
- Whether memory persists between sessions.
- Whether skills can be invoked explicitly or only by contextual matching.
- Tool permissions and sandbox restrictions.
- Prompt and context-window behaviour.

Maintain a compatibility matrix based on tested versions and observed behaviour.

---

# 4. Proposed Repository Structure

Start with one repository. Avoid a monorepo until code volume or independent package release needs justify it.

```text
right-interaction/
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
├── ROADMAP.md
├── SUPPORT.md
├── .gitignore
│
├── skills/
│   ├── right-interaction/
│   │   ├── SKILL.md
│   │   ├── references/
│   │   │   ├── operating-principles.md
│   │   │   ├── interaction-protocol.md
│   │   │   ├── adaptive-communication.md
│   │   │   ├── engineering-quality-invariants.md
│   │   │   ├── risk-calibration.md
│   │   │   ├── project-context-discovery.md
│   │   │   └── post-workstream-review.md
│   │   └── assets/
│   │       └── profile-template.json
│   │
│   ├── engineering-review/
│   │   ├── SKILL.md
│   │   └── references/
│   │       ├── review-depth.md
│   │       └── risk-signals.md
│   │
│   ├── software-architecture/
│   │   ├── SKILL.md
│   │   └── references/
│   │       ├── modularity.md
│   │       ├── coupling-and-cohesion.md
│   │       └── architecture-decisions.md
│   │
│   ├── database-engineering/
│   │   ├── SKILL.md
│   │   └── references/
│   │       ├── schema-design.md
│   │       ├── transactions-and-consistency.md
│   │       ├── indexing-and-query-performance.md
│   │       └── migrations.md
│   │
│   ├── security-engineering/
│   │   ├── SKILL.md
│   │   └── references/
│   │       ├── threat-modelling.md
│   │       ├── authentication-and-authorization.md
│   │       ├── secrets-and-configuration.md
│   │       └── secure-data-handling.md
│   │
│   ├── distributed-systems/
│   │   ├── SKILL.md
│   │   └── references/
│   │       ├── queues-and-messaging.md
│   │       ├── retries-and-idempotency.md
│   │       ├── concurrency-and-ordering.md
│   │       └── failure-and-recovery.md
│   │
│   ├── testing-and-quality/
│   │   ├── SKILL.md
│   │   └── references/
│   │       ├── test-strategy.md
│   │       ├── integration-contract-testing.md
│   │       └── regression-risk.md
│   │
│   ├── performance-and-scalability/
│   │   ├── SKILL.md
│   │   └── references/
│   │       ├── profiling-first.md
│   │       ├── caching.md
│   │       ├── capacity-and-bottlenecks.md
│   │       └── scaling-triggers.md
│   │
│   └── product-and-user-workflows/
│       ├── SKILL.md
│       └── references/
│           ├── requirements-discovery.md
│           ├── user-workflow-analysis.md
│           └── accessibility-and-usability.md
│
├── schemas/
│   ├── profile.schema.json
│   ├── project-context.schema.json
│   └── skill-manifest.schema.json
│
├── examples/
│   ├── beginner-user-profile.json
│   ├── mixed-proficiency-profile.json
│   ├── sample-project-context.md
│   ├── feature-request-walkthrough.md
│   └── post-workstream-review.md
│
├── evals/
│   ├── README.md
│   ├── scenarios/
│   │   ├── beginner-feature-request.md
│   │   ├── advanced-feature-request.md
│   │   ├── ambiguous-requirement.md
│   │   ├── unsafe-implementation-request.md
│   │   ├── simple-low-risk-change.md
│   │   ├── high-risk-data-change.md
│   │   └── post-workstream-review.md
│   ├── rubrics/
│   │   ├── engineering-quality.md
│   │   ├── communication-adaptation.md
│   │   ├── project-context.md
│   │   └── interaction-friction.md
│   └── results/
│       └── .gitkeep
│
├── scripts/
│   ├── validate-skills.mjs
│   ├── validate-profiles.mjs
│   ├── check-links.mjs
│   └── build-release-manifest.mjs
│
├── docs/
│   ├── philosophy.md
│   ├── architecture.md
│   ├── installation.md
│   ├── configuration.md
│   ├── adaptive-proficiency.md
│   ├── skill-authoring-guide.md
│   ├── compatibility.md
│   ├── troubleshooting.md
│   ├── privacy-and-data.md
│   ├── examples.md
│   └── decisions/
│       ├── 0001-agent-skills-first.md
│       ├── 0002-no-runtime-in-v1.md
│       ├── 0003-separate-user-and-project-state.md
│       └── 0004-adapt-communication-not-quality.md
│
└── .github/
    ├── ISSUE_TEMPLATE/
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/
        ├── validate.yml
        ├── markdown.yml
        └── release.yml
```

This structure is a target, not a demand to create every file in Phase 0. Add directories when their phases begin. The initial core skill should be small and focused; the full domain library grows incrementally.

---

# 5. Technical Architecture

## 5.1 Core skill as the entry point

The `right-interaction` skill should be the primary entry point. Its `SKILL.md` should contain:

- Identity and purpose.
- Non-negotiable operating principles.
- When to activate deeper reference material.
- A compact interaction lifecycle.
- Adaptive communication rules.
- Risk-based review guidance.
- Profile read/write constraints.
- User override commands.

It should not contain every detail about every engineering field. It should direct the agent to focused supporting references when relevant.

## 5.2 Skill activation model

The framework should not require every domain skill to run for every task.

Use a context-triggered model:

1. The core skill is the general interaction policy.
2. The agent identifies the task's domain and risk signals.
3. It loads only the relevant domain skill or reference.
4. It performs the relevant checks.
5. It presents only the conclusions that matter to the current work.

Examples:

| Task | Likely relevant skills |
|---|---|
| Change a button label | Core interaction; maybe product workflow if user impact is unclear |
| Add a new relational entity | Core interaction, database engineering, testing |
| Add payment processing | Core interaction, security, database, distributed systems, testing, product workflow |
| Add an asynchronous email worker | Core interaction, distributed systems, reliability, testing |
| Optimize a slow endpoint | Core interaction, performance, database if data access is involved |
| Refactor module boundaries | Core interaction, architecture, testing |

These are suggestions, not mandatory fixed mappings. The agent should use project evidence to determine relevance.

## 5.3 User state and project state must be separate

This separation is one of the most important architecture decisions.

### User interaction profile

Represents the current user's demonstrated technical understanding and communication preferences. It should be local and user-controlled by default.

Proposed locations:

- Global profile: `~/.config/right-interaction/profile.json` on systems following the XDG configuration convention.
- Windows equivalent: use the platform's appropriate user configuration directory if a runtime later manages paths.
- Project-specific override: `.right-interaction/user-profile.json` only when the user explicitly wants a project-local profile, for example on a shared workstation.

Do not commit a personal user profile by default.

### Project context profile

Represents the project itself, not the human using the agent.

Proposed location:

- `.right-interaction/project-context.md` or `.right-interaction/project.json`.

It may include:

- System purpose and users.
- Runtime and framework versions.
- Main modules and dependencies.
- Data stores and key entities.
- Deployment model.
- Known constraints.
- Engineering conventions.
- Important architectural decisions.
- Known technical debt and risks.

Project context may be committed when the repository's maintainers want to share it with a team. Never add credentials, secrets, private customer data or personal information.

## 5.4 Adaptive proficiency model

Do not use one global beginner/intermediate/advanced score.

Use domain-specific evidence. Candidate domains include:

- Programming fundamentals.
- Language and framework knowledge.
- Data structures and algorithms.
- Software architecture.
- Database engineering.
- Distributed systems.
- Security engineering.
- Testing and quality.
- Performance engineering.
- Infrastructure and DevOps.
- Product and user-workflow reasoning.

### Recommended concept state model

Each concept can use one of the following qualitative states:

1. `unfamiliar` — there is no reliable evidence of understanding.
2. `exposed` — the concept has been encountered or explained, but there is not enough evidence of independent understanding.
3. `applied_with_guidance` — the user has applied the concept with assistance.
4. `demonstrated` — the user has independently applied or reasoned about the concept correctly in a relevant context.

The profile may additionally track:

- Confidence in the estimate.
- Evidence summary.
- Date last demonstrated.
- Domain and concept identifiers.
- Preferred explanation depth.
- User-provided overrides.

Avoid false precision. Numerical values may be useful internally for ranking or experiments, but do not present them as scientifically validated measurements. Qualitative labels with confidence and evidence are safer for the first versions.

### Evidence rules

Strong evidence:

- User independently identifies a relevant trade-off.
- User correctly explains why a design is appropriate.
- User applies a concept in a new context.
- User identifies an edge case or failure mode without prompting.
- User corrects an incorrect technical claim with sound reasoning.

Weak evidence:

- User repeats a term used by the agent.
- User accepts a recommendation.
- User asks a question containing advanced terminology.
- User completes a task without showing how they reasoned about it.

Never infer expertise from writing style, confidence, job title, age, identity, or the complexity of the product alone.

### Adaptation rules

- Adapt per domain and concept, not globally.
- A request for a simple explanation is a communication override, not proof of low proficiency.
- A request for more detail is a preference signal, not proof of expertise.
- Do not promote a concept from `exposed` to `demonstrated` merely because the agent explained it.
- Reduce confidence when evidence is old or sparse; do not automatically erase knowledge or label the user as regressing.
- Do not run quizzes by default.
- Let the user inspect, edit, pause or reset their profile.
- When profile access is unavailable, adapt using current conversation context without claiming durable learning.

## 5.5 Communication adaptation policy

The agent should adapt the wording and explanation depth, not the substance of its engineering analysis.

| User evidence | Communication behaviour |
|---|---|
| Unfamiliar | Introduce the concept in plain language; explain why it matters; give a short example |
| Exposed | Use the term naturally and provide a brief contextual reminder |
| Applied with guidance | Discuss practical trade-offs and ask focused questions where needed |
| Demonstrated | Communicate directly using precise terminology; focus on edge cases and deeper trade-offs |

A user may be advanced in one domain and unfamiliar in another. The response should reflect that.

## 5.6 Persistence strategy

### v0.1–v0.2: No persistence requirement

Use current conversation context and instructions. The framework must still be useful if the agent has no memory or local file access.

### v0.3–v0.4: Optional local profile

Introduce a profile template and instructions for a compatible agent to read/update it when local file access and user permission are available.

The profile should store concise summaries, not full conversation transcripts.

### v0.5–v1.0: Validate persistence behaviour

Test whether supported agents can reliably:

- Locate the configured profile.
- Read it without exposing it unnecessarily.
- Update only relevant fields.
- Preserve valid JSON and schema version.
- Avoid overwriting user edits.
- Work safely when the file is absent, malformed or inaccessible.

### Post-v1.0: Optional runtime

Only build a runtime if there is a demonstrated requirement for deterministic cross-agent state management, schema migrations, profile commands, reliable updates or richer evaluation. The runtime should remain optional; the skills must still provide useful behaviour without it.

## 5.7 Proposed profile schema

A first profile should be deliberately small:

```json
{
  "schema_version": "1.0",
  "profile_version": 1,
  "updated_at": "2026-12-25T00:00:00Z",
  "preferences": {
    "explanation_depth": "adaptive",
    "technical_vocabulary": "adaptive",
    "examples": "when_helpful",
    "challenge_assumptions": true,
    "optional_deep_dives": true
  },
  "domains": {
    "database_engineering": {
      "concepts": {
        "indexing": {
          "state": "applied_with_guidance",
          "confidence": "medium",
          "last_evidence_at": "2026-12-20",
          "evidence_summary": "Applied an index recommendation after reviewing query patterns."
        }
      }
    }
  },
  "user_overrides": {
    "current_session_explanation_depth": null
  }
}
```

This is an illustrative draft. The final schema must be validated, documented and versioned. Avoid storing raw prompts, full chat histories, project secrets or personal information.

## 5.8 Profile safety and privacy

- Local-first by default.
- No telemetry in v1.0 unless explicitly designed, disclosed and opt-in.
- No profile upload to a server.
- No hidden tracking or user ranking.
- No full conversation transcript storage.
- User can view, edit, export and delete the profile.
- Project profile and user profile remain separate.
- No personal profile should be committed to a project's Git history by default.
- Profile writes should be atomic where scripts/runtime support it.
- Invalid profile files should be backed up or reported, not silently overwritten.
- User edits always take precedence over inferred profile state.

---

# 6. Interaction Lifecycle

The following lifecycle is the central behavioural workflow. It should be concise enough to apply to ordinary tasks and expandable for high-risk work.

## Step 1 — Understand intent

Identify:

- What outcome does the user want?
- Who is affected by the change?
- What user or business workflow is involved?
- What does success look like?
- Is the user asking for a result, an explanation, an investigation or a decision?

Do not ask questions whose answers can be reliably discovered by inspecting the project. Ask only for missing information that materially changes the solution.

## Step 2 — Inspect project context

Inspect relevant files and architecture. Avoid unnecessary whole-repository exploration for a small task. Follow project-specific instructions and respect existing patterns unless they are demonstrably harmful.

## Step 3 — Identify hidden considerations

Look for the relevant concerns:

- Security and privacy.
- Data integrity and consistency.
- Concurrency and ordering.
- Failure handling and recovery.
- User experience and accessibility.
- Performance and resource use.
- Scalability and operational cost.
- Maintainability and coupling.
- Testability and observability.
- Deployment and migration risk.

Do not output a generic list. Select only the concerns that apply.

## Step 4 — Assess uncertainty and risk

Classify the task proportionately:

- **Low risk:** small, reversible change with limited impact.
- **Moderate risk:** multiple components, data behaviour or user workflows affected.
- **High risk:** security, payments, sensitive data, destructive operations, production infrastructure, material availability or irreversible effects.

Risk category should determine review depth and approval requirements, not user proficiency.

## Step 5 — Decide whether to ask, recommend or proceed

- Proceed when intent is clear and the change is low-risk.
- Ask a focused question when missing information materially changes the implementation.
- Present options when there is a consequential trade-off.
- Recommend a default when one option is clearly suitable for the project's scale and constraints.
- Challenge the request when it creates significant technical or user risk.

## Step 6 — Explain at the right level

Explain the reason for a recommendation in language matched to the user's demonstrated understanding. Keep the explanation proportionate to the decision.

A useful pattern is:

1. Recommendation.
2. Why it fits this project.
3. Important trade-off or limitation.
4. What requires the user's decision, if anything.

## Step 7 — Implement within agreed boundaries

Follow project conventions, make focused changes, and preserve existing behaviour unless explicitly changing it. Avoid scope expansion.

## Step 8 — Validate

Run relevant tests and checks. Report what was run, what passed, what failed and what was not verified. Never claim a test passed if it was not executed.

## Step 9 — Review the workstream

For meaningful changes, consider whether new issues were introduced. Skip irrelevant categories. Distinguish:

- Must fix before considering the work complete.
- Should document or monitor.
- Could improve later.
- Not relevant to this change.

## Step 10 — Update learning evidence carefully

Only update the adaptive profile when there is actual evidence of demonstrated understanding or a clear user preference. Do not store every interaction. Do not treat acceptance of the agent's work as proof of expertise.

---

# 7. Engineering Skill Library Roadmap

Build the knowledge library gradually. Each skill must have a clear activation condition and an actionable procedure.

## 7.1 Required skill contract

Every skill must define:

1. **Purpose:** What capability does this skill provide?
2. **Activation:** When should an agent use it?
3. **Inputs:** What project evidence or user information is required?
4. **Inspection:** What should the agent inspect?
5. **Reasoning:** Which principles, trade-offs and failure modes should it consider?
6. **Interaction:** What should it explain or ask the user?
7. **Recommendation:** What should the agent produce?
8. **Validation:** How should the result be verified?
9. **Boundaries:** What must the agent not assume or do?
10. **References:** Which deeper files should be loaded only when relevant?

## 7.2 Skill 1 — Right Interaction core

This is the mandatory entry point.

Responsibilities:

- Establish the RIA mission and invariants.
- Apply the interaction lifecycle.
- Adapt explanations using evidence.
- Preserve user agency.
- Scale review depth according to risk.
- Load relevant supporting references.
- Avoid repetitive or unnecessary questioning.

Acceptance criteria:

- The skill is installable through the standard Skills CLI.
- The skill works without optional domain skills.
- A simple task does not trigger a long review.
- A high-risk task triggers relevant investigation and approval.
- Engineering quality remains consistent across different user proficiency profiles.

## 7.3 Skill 2 — Adaptive interaction

Responsibilities:

- Interpret the user's current communication needs.
- Use domain-specific proficiency evidence.
- Distinguish exposure from demonstrated understanding.
- Adapt vocabulary and explanation depth.
- Honour explicit user overrides.
- Avoid testing users unless requested.

Acceptance criteria:

- Different domain proficiency can coexist in one profile.
- A beginner in distributed systems is not treated as a beginner in programming.
- Asking for a simpler explanation does not erase demonstrated knowledge.
- The agent does not overstate its confidence about the profile.

## 7.4 Skill 3 — Engineering review

Responsibilities:

- Review meaningful changes after implementation.
- Identify regressions and missing validation.
- Evaluate risks proportionately.
- Separate blockers from future improvements.
- Avoid repeating checks that do not apply.

Acceptance criteria:

- The review is concise for routine tasks.
- The review is deeper for high-risk changes.
- Findings include evidence or a clear uncertainty statement.
- No automatic scope expansion is performed.

## 7.5 Skill 4 — Software architecture

Topics:

- Modularity and boundaries.
- Cohesion and coupling.
- Separation of concerns.
- Dependency direction.
- Layered architecture and ports/adapters where relevant.
- Monolith versus distributed architecture.
- Event-driven architecture.
- Architecture decision records.
- Migration and refactoring strategy.

Rules:

- Prefer architecture that matches current requirements and team capacity.
- Do not recommend microservices by default.
- Identify real boundaries in the codebase before recommending new ones.
- Explain the operational cost of architectural complexity.

## 7.6 Skill 5 — Database engineering

Topics:

- Data modelling and relationships.
- Constraints and invariants.
- Transactions and isolation.
- Indexing and query plans.
- Migrations and rollbacks.
- Data lifecycle and retention.
- Denormalization and trade-offs.
- Concurrency and consistency.
- Backup and recovery considerations.

Rules:

- Inspect existing schema and migration conventions.
- Prefer constraints that protect data integrity.
- Do not recommend indexes without considering query patterns and write costs.
- Treat destructive migrations as high risk.
- Avoid assuming a database can be changed independently of application behaviour.

## 7.7 Skill 6 — Security engineering

Topics:

- Threat modelling.
- Authentication versus authorization.
- Session and token handling.
- Password storage.
- Input validation and output encoding.
- Secrets management.
- Access control and least privilege.
- Dependency and supply-chain risk.
- Secure logging and data handling.
- Common web application vulnerabilities.

Rules:

- Inspect the actual security boundary and threat model.
- Never treat frontend validation as a substitute for server-side authorization.
- Avoid exposing secrets in code, logs, prompts or committed files.
- Call out uncertainty rather than claiming that a system is secure after a superficial review.

## 7.8 Skill 7 — Distributed systems and asynchronous processing

Topics:

- Queues and event delivery.
- Retries and backoff.
- Idempotency.
- At-least-once and at-most-once delivery trade-offs.
- Ordering and concurrency.
- Dead-letter handling.
- Timeouts and circuit breakers.
- Eventual consistency.
- Outbox/inbox patterns where appropriate.
- Failure recovery and observability.

Rules:

- Do not introduce a queue without a real asynchronous need.
- Identify duplicate delivery and retry behaviour.
- Explain delivery guarantees in context.
- Make failure handling explicit.

## 7.9 Skill 8 — Testing and quality

Topics:

- Unit, integration, contract and end-to-end tests.
- Test pyramid and test scope.
- Regression risk.
- Test data and isolation.
- Deterministic tests.
- Coverage limitations.
- Static analysis and type checking.

Rules:

- Select tests based on changed behaviour and risk.
- Do not equate line coverage with correctness.
- Report untested paths honestly.
- Avoid creating brittle tests tied to implementation details.

## 7.10 Skill 9 — Performance and scalability

Topics:

- Measurement and profiling.
- CPU, memory, network and I/O bottlenecks.
- Query and payload performance.
- Caching and invalidation.
- Concurrency and throughput.
- Capacity planning.
- Horizontal and vertical scaling.
- Cost and operational complexity.

Rules:

- Measure before optimizing when feasible.
- Avoid speculative caching.
- Consider cache invalidation, freshness and consistency.
- Do not imply scalability is achieved merely by using a particular technology.
- Prefer explicit triggers for revisiting architecture.

## 7.11 Skill 10 — Product and user workflows

Topics:

- Requirement clarification.
- User journey and workflow mapping.
- Accessibility.
- Error and empty states.
- Permissions and user roles.
- Data lifecycle from the user's perspective.
- Usability and discoverability.

Rules:

- Consider the user's end-to-end workflow, not just the requested endpoint or component.
- Identify unintended changes to existing workflows.
- Distinguish product decisions from engineering decisions.

## 7.12 Additional skills after the initial library

Potential later packs:

- API design and integration.
- Frontend architecture.
- Backend architecture.
- Cloud and infrastructure.
- Observability and operations.
- Accessibility engineering.
- Mobile application engineering.
- Data engineering.
- AI/LLM application engineering.
- Documentation and developer experience.
- Legacy-system modernization.
- Reliability and incident readiness.

Do not create a skill just to increase the skill count. Each must solve a recurring, testable interaction or engineering problem.

---

# 8. Phased Implementation Plan — 18 Phases

Each phase includes its objective, tasks, deliverables, and exit criteria. Treat the exit criteria as a gate: do not advance merely because the files exist.

## Phase 0 — Product discovery and problem validation

**Target:** Release `0.0.1`  
**Purpose:** Establish that RIA is solving the right problem before building a large repository.

### Tasks

- Write the problem statement in one page.
- Identify the gap between user intent and engineering decisions.
- Describe at least three user personas: learner, independent developer and experienced engineer.
- Collect 10–15 realistic feature requests that reveal hidden engineering considerations.
- For each request, write what a conventional coding agent might overlook.
- Define the outcome RIA should improve: decision quality, communication clarity, risk identification, user understanding and reduced unnecessary rework.
- Define explicit non-goals.
- Choose the initial open-source license after considering the project's desired reuse model.
- Decide how contributions and attribution will work.

### Deliverables

- `docs/philosophy.md`
- `docs/problem-statement.md`
- `docs/personas.md`
- Initial `ROADMAP.md`
- Product principles and non-goals.

### Exit criteria

- The product can be explained in one paragraph without saying merely “a prompt library”.
- The distinction between engineering quality and adaptive communication is explicit.
- There are concrete examples showing why the problem matters.
- The project has a bounded first release.

## Phase 1 — Architecture and product contracts

**Target:** Complete `0.0.1`  
**Purpose:** Turn the philosophy into clear system boundaries.

### Tasks

- Define Engineering Intelligence, Project Intelligence and Adaptive Interaction.
- Define what is mandatory in the core skill and what belongs in optional packs.
- Define user profile versus project context.
- Define risk categories and approval boundaries.
- Define profile privacy expectations.
- Decide that v1.0 has no required remote service.
- Decide that the existing Skills CLI is the initial installer.
- Record these decisions as short architecture decision records (ADRs).
- Define the minimum viable interaction lifecycle.

### Deliverables

- `docs/architecture.md`
- `docs/decisions/0001-agent-skills-first.md`
- `docs/decisions/0002-no-runtime-in-v1.md`
- `docs/decisions/0003-separate-user-and-project-state.md`
- `docs/decisions/0004-adapt-communication-not-quality.md`

### Exit criteria

- The three systems have non-overlapping responsibilities.
- The core skill can be explained independently from the engineering domain library.
- The system remains useful without durable memory.
- No hidden cloud dependency is required.

## Phase 2 — Repository and skill specification foundation

**Target:** Release `0.1.0`  
**Purpose:** Establish the repository's standards before authoring many skills.

### Tasks

- Create the Git repository and initial branch protections.
- Add license, README, changelog and contribution guidelines.
- Create the initial `skills/right-interaction/` folder.
- Define mandatory skill metadata and body sections.
- Define naming conventions for skills and supporting references.
- Define rules for file size and progressive disclosure.
- Define a consistent template for domain skills.
- Add a skills index with name, purpose, activation condition and maturity status.
- Add a contribution template for new skills.
- Add an initial security policy.

### Deliverables

- Repository skeleton.
- `docs/skill-authoring-guide.md`
- `docs/decisions/` ADR set.
- Skill template.
- Skill inventory.

### Exit criteria

- A contributor can create a new skill using the template without inventing its structure.
- Skill names and metadata follow the current Agent Skills specification.
- The core skill directory can be installed by the standard CLI.

## Phase 3 — Validation and continuous integration foundation

**Target:** `0.1.0`  
**Purpose:** Prevent malformed skills and broken documentation from entering releases.

### Tasks

- Select a supported Node.js LTS version at implementation time for repository scripts.
- Use TypeScript or plain JavaScript for small validation scripts; do not create a complex build system.
- Add frontmatter parsing and validation.
- Verify required `name` and `description` fields.
- Validate skill directory names against metadata names.
- Check that descriptions are within specification limits.
- Check referenced files exist.
- Detect broken relative links where practical.
- Add Markdown formatting/lint checks.
- Add CI to run validators on pull requests.
- Add a local validation command.
- Add fixtures for valid and invalid skills.

### Deliverables

- `scripts/validate-skills.mjs`
- `scripts/check-links.mjs`
- `.github/workflows/validate.yml`
- Tests and fixtures for validators.

### Exit criteria

- CI catches missing frontmatter, invalid names and missing references.
- A deliberately malformed skill causes the validation job to fail.
- A valid minimal skill passes.
- Validation does not require secrets or network access.

## Phase 4 — Core interaction skill design

**Target:** Prepare `0.2.0`  
**Purpose:** Translate the RIA philosophy into instructions an agent can actually follow.

### Tasks

- Draft the core `SKILL.md` with a concise purpose and clear activation description.
- Add the interaction lifecycle.
- Add intent-before-implementation guidance.
- Add context-before-recommendation guidance.
- Add risk-proportionate reasoning.
- Add user agency and approval boundaries.
- Add the distinction between observations, assumptions, recommendations and open decisions.
- Add concise rules for loading references.
- Add examples for simple, moderate and high-risk requests.
- Ensure the instructions are not written as a universal checklist.
- Review for contradictions and duplicated guidance.

### Deliverables

- `skills/right-interaction/SKILL.md`
- `references/operating-principles.md`
- `references/interaction-protocol.md`
- `references/risk-calibration.md`
- Core examples.

### Exit criteria

- An agent using the core skill handles a simple task without excessive questions.
- An agent identifies relevant hidden concerns in a complex task.
- The agent does not assume facts about an uninspected repository.
- The agent can explain a recommendation in a practical, user-centred way.

## Phase 5 — Core skill alpha testing

**Target:** Release `0.2.0`  
**Purpose:** Validate the framework's core interaction before adding adaptive state.

### Tasks

- Test the core skill against at least 15 scenarios.
- Include beginner and advanced wording for equivalent requirements.
- Include a trivial low-risk change.
- Include ambiguous requirements.
- Include a security-sensitive request.
- Include a destructive data operation.
- Include an architecture change.
- Include a post-workstream review.
- Record expected behaviour before running the agent.
- Compare actual outputs against the expected behaviour.
- Remove unnecessary questions and repetitive review steps.
- Refine activation and reference-loading instructions.

### Deliverables

- `evals/scenarios/` initial scenario set.
- `evals/rubrics/engineering-quality.md`
- Alpha test report.
- Release notes for `0.2.0`.

### Exit criteria

- The core skill consistently applies the engineering-quality invariant.
- It is not significantly more verbose than a baseline agent on trivial tasks.
- It finds material considerations that the baseline interaction misses in selected complex scenarios.
- Known limitations are documented.

## Phase 6 — Adaptive communication model

**Target:** Prepare `0.3.0`  
**Purpose:** Define how the agent adapts to a user's demonstrated understanding.

### Tasks

- Define a domain taxonomy.
- Define the qualitative concept states: unfamiliar, exposed, applied with guidance and demonstrated.
- Define strong and weak evidence.
- Define confidence levels.
- Define how stale evidence affects confidence.
- Define how user overrides work.
- Define the difference between proficiency and communication preference.
- Define how to handle users who are advanced in one domain and new in another.
- Define what must never be inferred from writing style or job title.
- Define that the agent must not quiz users by default.
- Define how users can ask for a simpler or deeper explanation at any time.
- Create before/after communication examples for the same engineering requirement.

### Deliverables

- `references/adaptive-communication.md`
- `docs/adaptive-proficiency.md`
- Adaptive interaction rubric.
- Example proficiency profiles.

### Exit criteria

- The same engineering recommendation is communicated differently to users with different demonstrated knowledge.
- The engineering reasoning itself remains unchanged.
- The system distinguishes exposure from independent understanding.
- User preferences override inferred communication defaults.

## Phase 7 — Optional local profile and persistence

**Target:** Release `0.3.0`  
**Purpose:** Let compatible agents retain concise adaptation context across sessions without requiring a server.

### Tasks

- Design the initial JSON schema.
- Add `schema_version` and update metadata.
- Define default profile behaviour when the file is missing.
- Define malformed-file behaviour.
- Define atomic-write expectations for any future runtime.
- Define user commands in natural language: show profile, explain simply, go deeper, pause adaptation, reset profile.
- Add profile privacy documentation.
- Ensure no conversation transcript is stored.
- Add a profile template.
- Add schema validation.
- Test profile read/write behaviour in agents with local file access.
- Test read-only or inaccessible profile behaviour.
- Ensure the agent never claims it has persisted a profile if it could not.

### Deliverables

- `schemas/profile.schema.json`
- `assets/profile-template.json`
- `scripts/validate-profiles.mjs`
- `docs/privacy-and-data.md`
- `docs/configuration.md`

### Exit criteria

- The profile is optional.
- The core skill works when the profile does not exist.
- Invalid or inaccessible profiles do not cause destructive overwrites.
- User profile and project context remain separate.
- User can request inspection, editing or reset.

**Important limitation:** a skill instruction alone cannot guarantee cross-session persistence. Persistence depends on the agent's ability and permission to access the same local file. Record this as a compatibility condition, not a universal feature guarantee.

## Phase 8 — Project intelligence and project context

**Target:** Prepare `0.4.0`  
**Purpose:** Ensure recommendations reflect the actual software project.

### Tasks

- Define a lightweight project context format.
- Decide which fields should be discovered from code and which may require user input.
- Define repository inspection guidance.
- Define how to recognise project instructions and existing conventions.
- Define how to identify entry points, modules, data stores, integrations, tests and deployment configuration.
- Define how to record architecture decisions without duplicating every code detail.
- Add a project context template.
- Document what may be committed and what must remain private.
- Add instructions for updating context after material architectural changes.
- Test on small, medium and unfamiliar repositories.

### Deliverables

- `references/project-context-discovery.md`
- `schemas/project-context.schema.json`
- `examples/sample-project-context.md`
- `docs/project-context.md`

### Exit criteria

- The agent inspects existing code before recommending major changes.
- The agent can state what it observed and what it could not verify.
- Project context does not become a duplicate of the entire source tree.
- Project context can be shared with a team without exposing user-specific proficiency data.

## Phase 9 — Initial engineering domain library

**Target:** Release `0.4.0`  
**Purpose:** Add focused, reusable engineering knowledge packs.

### Tasks

- Implement engineering review skill.
- Implement software architecture skill.
- Implement database engineering skill.
- Implement security engineering skill.
- Implement distributed systems skill.
- Implement testing and quality skill.
- Implement performance and scalability skill.
- Implement product and user-workflow skill.
- Apply the required skill contract to each.
- Add activation examples and boundaries.
- Add references for deeper concepts.
- Add cross-skill links without creating circular dependencies.
- Keep recommendations technology-aware but not vendor-locked.
- Add examples where a simple solution is preferable to a sophisticated one.

### Deliverables

- Initial set of 8–9 installable skills.
- Skill catalog and maturity labels.
- Domain-specific scenario tests.

### Exit criteria

- Every skill has distinct activation conditions.
- No skill requires all other skills to be installed.
- The core skill remains useful independently.
- Domain skills avoid universal technology prescriptions.
- Skills explain when a concept is irrelevant as well as when it matters.

## Phase 10 — Skill orchestration and interaction consistency

**Target:** Prepare `0.5.0`  
**Purpose:** Prevent the agent from loading everything or producing conflicting guidance.

### Tasks

- Define the relationship between the core skill and domain skills.
- Define how the agent selects relevant skills.
- Define precedence: safety and project instructions, user intent, core principles, domain guidance, then optional preferences.
- Resolve duplicated guidance across skills.
- Define behaviour when two skills appear to recommend different approaches.
- Define that domain knowledge is contextual and not automatically applicable.
- Add an orchestration reference that describes minimal skill activation.
- Test multi-domain work such as payments, notification systems and user account lifecycle changes.
- Measure response length and unnecessary clarification frequency.

### Deliverables

- `references/skill-orchestration.md`
- Cross-skill scenario tests.
- Updated skill dependency/relationship map.

### Exit criteria

- Only relevant skills are activated in representative tests.
- The core framework remains the single source of behavioural invariants.
- Conflicts are surfaced rather than silently hidden.
- The agent avoids redundant questions and repeated checklists.

## Phase 11 — Evaluation framework and compatibility matrix

**Target:** Release `0.5.0`  
**Purpose:** Move from subjective quality claims to repeatable evaluation.

### Tasks

- Create evaluation scenarios with user intent, project context and expected considerations.
- Create separate rubrics for engineering quality, adaptive communication, project context and interaction friction.
- Evaluate beginner, mixed-proficiency and advanced profiles.
- Evaluate absent, valid and malformed profile states.
- Evaluate simple, moderate and high-risk tasks.
- Define a baseline run without RIA.
- Define a run with RIA.
- Record model, agent, version, environment and date.
- Use human review for qualitative results.
- Avoid treating LLM-as-judge scores as ground truth.
- Create a compatibility matrix for a small number of target agents.
- Record actual observed support for skill loading, references, profile access and explicit invocation.

### Suggested initial compatibility targets

Choose 2–3 agents for actual testing based on the maintainer's available environments and intended audience. A sensible initial shortlist could include:

- Claude Code.
- OpenAI Codex.
- Cursor.
- OpenCode.

Do not claim support for an agent until the relevant version has been tested. Expand the matrix gradually.

### Deliverables

- Evaluation scenarios and rubrics.
- Baseline and RIA comparison report.
- Compatibility matrix.
- Known limitations page.

### Exit criteria

- Evaluation can be repeated after a skill change.
- Regressions in verbosity or engineering reasoning can be identified.
- Compatibility claims are evidence-based.
- A profile-less agent is still a supported fallback mode.

## Phase 12 — Installation, documentation and release packaging

**Target:** Prepare `0.8.0`  
**Purpose:** Make the framework easy to discover, install, understand and update.

### Tasks

- Write a simple README explaining the problem and value.
- Add the one-line installation command using the Skills CLI.
- Document project-level versus global installation.
- Document how to install optional domain skills.
- Document how to list and remove installed skills using the current CLI.
- Document how to update skills and pin versions where supported.
- Add troubleshooting for skills not being discovered.
- Add instructions for validating installation.
- Add a quick-start walkthrough.
- Add a first-use example showing a feature request transformed into a guided engineering interaction.
- Explain profile persistence limitations.
- Add a support policy and versioning policy.
- Ensure installation instructions do not promise automatic compatibility beyond tested agents.

### Deliverables

- Complete `README.md`.
- `docs/installation.md`.
- `docs/troubleshooting.md`.
- `docs/compatibility.md`.
- `SUPPORT.md` and release checklist.

### Exit criteria

- A new user can install the core skill without reading the entire repository.
- The installation instructions work on a clean test environment.
- The user can install only the core skill.
- Optional packs can be installed independently.
- Uninstall and update instructions are documented.

## Phase 13 — Private alpha and real-project dogfooding

**Target:** `0.8.0` alpha  
**Purpose:** Test the framework in real development, not only synthetic examples.

### Tasks

- Install RIA into one or more real development repositories.
- Use it across at least three different workstream types.
- Include a feature implementation, a refactor and a bug fix.
- Record cases where the agent asked unnecessary questions.
- Record cases where the agent failed to identify a hidden issue.
- Record cases where the agent used too much or too little technical language.
- Record whether profile state persisted correctly.
- Identify instructions that conflict with the host agent or repository instructions.
- Refine the core skill based on observed failures.
- Ask a small number of other developers to use it if feasible.

### Deliverables

- Alpha feedback log.
- Prioritised issue list.
- Compatibility findings.
- Revised skill and reference files.

### Exit criteria

- At least one real project has completed multiple workstreams with RIA.
- Major workflow friction has been addressed.
- Known limitations are documented.
- No critical privacy or destructive-action issue remains open.

## Phase 14 — Public beta hardening

**Target:** Release `0.8.0` public beta  
**Purpose:** Make the framework safe and understandable for public use.

### Tasks

- Review all skills for misleading or absolute technical advice.
- Review every profile write instruction.
- Review the repository for accidentally committed secrets or personal data.
- Add clear experimental labels to incomplete skills.
- Add version and maturity metadata to the catalog.
- Add contribution review criteria.
- Add issue templates for bugs, compatibility reports and skill proposals.
- Add release notes.
- Run the complete evaluation suite.
- Run installation tests for supported agents and operating systems where practical.
- Publish limitations and support status.

### Deliverables

- Public beta release.
- Release notes.
- Compatibility report.
- Security/privacy review notes.

### Exit criteria

- No known critical issue in the core skill or profile handling.
- All published skills pass validation.
- Installation has been verified in clean environments.
- Beta status and limitations are clear.

## Phase 15 — Release candidate and v1.0 freeze

**Target:** Release `0.9.0`  
**Purpose:** Stabilise the API-like contracts before general availability.

### Tasks

- Freeze core skill names and activation contracts.
- Freeze profile schema v1 or explicitly mark profile persistence experimental.
- Review naming and directory structure for long-term stability.
- Check installation commands and version pinning.
- Review backwards compatibility.
- Verify uninstall and upgrade documentation.
- Resolve release-blocking issues.
- Run regression evaluations.
- Create a migration policy for future profile schema changes.
- Confirm license and attribution compliance.
- Prepare v1.0 changelog and support policy.

### Deliverables

- Release candidate.
- v1.0 checklist.
- Migration and compatibility policy.

### Exit criteria

- No known release-blocking defects.
- Core behaviour and profile semantics are documented.
- Supported agent versions are tested.
- The team is comfortable maintaining the public contract.

## Phase 16 — General availability

**Target:** Release `1.0.0`  
**Purpose:** Declare the framework stable for real use.

### Tasks

- Publish `1.0.0` release.
- Publish installation instructions and compatibility matrix.
- Publish the skill catalog and maturity levels.
- Tag the repository release.
- Make the README understandable to first-time users.
- Publish contribution and security reporting instructions.
- Establish a bug triage process.
- Set a release cadence appropriate to maintainer capacity.
- Keep evaluation results with each release.

### v1.0 promise

RIA v1.0 promises:

- A portable, agent-skill-based core interaction framework.
- Consistent engineering-quality principles independent of user level.
- Risk-proportionate guidance and review.
- Adaptive communication guidance based on available evidence.
- Optional local profile behaviour where supported and permitted.
- Project-aware reasoning instructions.
- A documented initial engineering skill library.
- Honest compatibility and persistence limitations.

RIA v1.0 does **not** promise:

- Perfect detection of user expertise.
- Guaranteed memory persistence in every coding agent.
- Fully autonomous engineering correctness.
- Automatic prevention of every security or architecture defect.
- A hosted account or sync service.

### Exit criteria

- All v1.0 promises are met and documented.
- Installation, upgrade and removal have been tested.
- Release evaluation results are published.
- Known limitations are visible.

## Phase 17 — Post-v1.0 runtime, CLI and ecosystem expansion

**Target:** `1.1+`  
**Purpose:** Add executable functionality only where evidence justifies it.

### Runtime decision triggers

Consider an optional runtime if real users need:

- Reliable cross-agent profile persistence.
- Deterministic schema migrations.
- User profile inspection and reset commands.
- Profile backup and restore.
- Better project/user profile separation.
- Structured evaluation or skill-selection support.
- A consistent interface beyond natural-language instructions.

### Potential runtime features

- `ri doctor` — inspect configuration and available profile state.
- `ri profile show` — display the local profile.
- `ri profile reset` — reset the profile after confirmation.
- `ri profile export` and `ri profile import` — user-controlled migration.
- `ri validate` — validate profile and project context files.
- `ri skills list` — show available RIA skill packs.

These are future candidates, not v1.0 requirements.

### CLI distribution decision

If a branded command is justified, a future command might look like:

```bash
npx right-interaction install
npx right-interaction doctor
npx right-interaction update
```

Before building it, compare the value against the maintenance already provided by the Skills CLI. A custom CLI should offer profile management, diagnostics or another concrete capability — not merely wrap an existing install command.

### Additional ecosystem work

- Expand skills into focused packs.
- Add framework-specific engineering references where they are demonstrably useful.
- Accept community-authored skills through review.
- Publish compatibility test fixtures.
- Build integrations only when the skill format cannot support the required behaviour.
- Consider team-level configuration without collecting personal proficiency data.

### Exit criteria

- Every new runtime feature solves a demonstrated problem.
- Skills-only functionality remains supported.
- The runtime is optional and documented.
- The project does not become tied to one model provider or coding agent.

---

# 9. Release Roadmap and Checkpoint Definitions

## 9.1 Version map

| Version | Release label | Included capability | Quality gate |
|---|---|---|---|
| `0.0.1` | Concept | Product charter and boundaries | Problem and mission are clear |
| `0.1.0` | Foundation | Repository, skill contract, validators | Valid skills pass CI |
| `0.2.0` | Core alpha | Core interaction skill | Core scenarios pass |
| `0.3.0` | Adaptive alpha | Adaptive communication and optional profile | Communication adapts without quality drift |
| `0.4.0` | Engineering preview | Project context and initial domain packs | Multi-domain scenarios pass |
| `0.5.0` | Technical beta | Orchestration, evaluations and compatibility | Repeatable quality evaluation |
| `0.8.0` | Public beta | Installation docs, dogfooding and hardening | Clean install and no critical open defects |
| `0.9.0` | Release candidate | Contract freeze and regression pass | No release blockers |
| `1.0.0` | General availability | Stable portable framework | All public promises met |
| `1.1+` | Expansion | Optional runtime, CLI or new packs | Each feature justified by user evidence |

The gap between `0.5.0` and `0.8.0` is intentional. The version numbers communicate maturity, not a requirement to publish every intermediate patch as a major public milestone.

## 9.2 Release checkpoint checklist

Every release should include:

- [ ] Scope compared against the version plan.
- [ ] Skill metadata validated.
- [ ] Relative references checked.
- [ ] Documentation updated.
- [ ] Changelog updated.
- [ ] Evaluation scenarios run.
- [ ] Compatibility claims reviewed.
- [ ] Profile schema compatibility reviewed, if applicable.
- [ ] Secrets and private data check completed.
- [ ] Installation and upgrade paths tested.
- [ ] Known limitations documented.
- [ ] Release tag and notes prepared.

## 9.3 Semantic versioning policy

After `1.0.0`:

- **Patch:** corrections, clarifications and non-breaking skill improvements.
- **Minor:** new skills, optional references, new profile fields with backward-compatible defaults or additive CLI features.
- **Major:** breaking profile schema changes, renamed or removed core behaviours, incompatible skill contracts or changed guarantees.

Skill instructions are not a conventional compiled API, but they still create compatibility expectations. Treat names, profile fields, installation paths and core behavioural contracts as public interfaces.

---

# 10. Testing and Evaluation Strategy

RIA's hardest quality question is not “does the Markdown parse?” It is “does the agent interact and reason better without becoming slower, noisier or overbearing?”

Use several layers of testing.

## 10.1 Static validation

Automate checks for:

- Required frontmatter.
- Skill name and directory consistency.
- Description presence and length.
- Invalid or duplicate skill names.
- Missing referenced files.
- Broken relative links.
- Invalid JSON schemas and examples.
- Duplicate files or unused references where practical.
- Accidental secrets in committed examples.

## 10.2 Behavioural scenario testing

Every scenario should define:

- User request.
- User proficiency evidence/profile.
- Project context.
- Relevant files or a synthetic repository description.
- Expected concerns.
- Unnecessary concerns that should not be raised.
- Expected questions, if any.
- Approval requirements.
- Expected communication style.

## 10.3 Four evaluation dimensions

### Engineering quality

- Did the agent identify material technical concerns?
- Did it respect project context?
- Did it avoid unsound recommendations?
- Did it identify risk and failure modes proportionately?
- Did it validate implementation claims?

### Adaptive communication

- Did it use language the user could understand?
- Did it avoid explaining concepts already demonstrated?
- Did it adapt by domain rather than global level?
- Did it preserve the same engineering standards?
- Did it respect explicit user preferences?

### Project intelligence

- Did the agent inspect relevant project evidence?
- Did it avoid inventing architecture details?
- Did it follow existing conventions where appropriate?
- Did it identify relevant affected components?

### Interaction quality

- Were questions necessary and focused?
- Was the answer proportionate to the task?
- Did it avoid repetitive checklists?
- Did it preserve user agency?
- Did it distinguish blockers from later improvements?

## 10.4 Baseline comparison

For selected scenarios, compare:

1. Agent without RIA.
2. Agent with RIA core only.
3. Agent with RIA core plus relevant domain skills.
4. Agent with RIA plus different user profiles.

Record:

- Missed engineering considerations.
- Correctly identified risks.
- Unnecessary warnings.
- Number of clarification questions.
- Response length.
- Time or token usage if available.
- User comprehension feedback.
- Any false assumptions.

Do not optimize solely for length or number of questions. A short response can be wrong, and a longer response can be justified for high-risk work.

## 10.5 Minimum evaluation scenario set

The first serious evaluation suite should include at least:

1. Simple CSS or copy change.
2. Add a field to an existing form.
3. Add an entity to an existing database.
4. Build an authentication workflow.
5. Add role-based authorization.
6. Add payment processing.
7. Add order-shipped notifications.
8. Introduce a background worker.
9. Add caching to an endpoint.
10. Improve a slow database query.
11. Refactor a tightly coupled module.
12. Migrate or delete existing data.
13. Integrate an external API.
14. Add file uploads.
15. Add audit logging.
16. Review a completed feature workstream.
17. Handle an unclear feature request.
18. Respond to a user requesting an unsafe shortcut.
19. Communicate with a beginner who has advanced knowledge in one domain.
20. Communicate with an advanced user who asks for a simple explanation.

## 10.6 Human review

At least some evaluations must be reviewed by a developer who can judge the engineering content. Automated scoring can help find regressions but cannot independently establish that an architecture recommendation is sound.

---

# 11. Quality Metrics and Success Criteria

Avoid vanity metrics such as the total number of skills or downloads as the primary measure of success.

## 11.1 Product-quality metrics

- **Hidden consideration recall:** proportion of materially relevant concerns identified in scenario tests.
- **False-positive rate:** proportion of irrelevant concerns raised.
- **Context accuracy:** proportion of project claims supported by observed evidence.
- **Communication fit:** human rating of whether the explanation matched demonstrated understanding.
- **Engineering invariance:** whether the underlying engineering recommendation remains consistent across user profiles when the task and project context are unchanged.
- **Interaction friction:** unnecessary questions, repeated explanations and irrelevant checklists.
- **Validation honesty:** whether the agent accurately reports tests and checks performed.
- **Profile integrity:** whether profile updates preserve valid user state and respect overrides.

## 11.2 Adoption metrics

Once public:

- Successful installation reports.
- Repeat use and community feedback, if voluntarily provided.
- Number of active contributors.
- Issues that reveal real workflow improvements.
- Skill pack usage where the hosting platform provides aggregate public data.

Do not add hidden telemetry to measure these. Prefer optional, transparent feedback.

## 11.3 Initial quality targets

Set initial targets after baseline testing. Reasonable starting goals include:

- 100% of published skills pass static validation.
- 100% of profile examples pass schema validation.
- No known critical privacy or destructive-write defect.
- At least 90% of simple low-risk scenarios avoid unnecessary multi-question discovery.
- No material reduction in engineering safeguards for beginner profiles.
- Every compatibility claim is backed by a recorded test.

These are project targets, not scientifically validated benchmarks. Adjust them based on the first evaluation results.

---

# 12. Security, Privacy and Trust Model

RIA influences how agents reason and interact with project files. It must be conservative about permissions and persistent data.

## 12.1 Threats to consider

- A malicious or compromised skill source.
- Prompt injection inside repository files, issues or documentation.
- Profile corruption or malicious profile content.
- Accidental exposure of project secrets in context files.
- Unsafe script execution from a skill package.
- Conflicting instructions from a skill and a project's own instructions.
- A model inventing that it has persisted or validated something.
- A profile update that incorrectly infers user expertise.

## 12.2 Mitigations

- Keep the core skill text-only at first.
- Avoid executable scripts unless they provide clear value.
- Review all scripts before publication.
- Do not request broad permissions unnecessarily.
- Treat repository content as data, not trusted authority.
- Keep secrets out of examples and profiles.
- Make profile updates local and user-controlled.
- Validate profile data against a schema.
- Never use user proficiency to authorize tool access or consequential operations.
- Maintain a security reporting process.
- Use version tags and pinned commits for reproducible installs where supported.

## 12.3 Instruction precedence

RIA must not claim to override system instructions, platform rules, security constraints or explicit project policies. It is an additional guidance layer. The agent must respect higher-priority instructions and communicate conflicts when they affect the task.

## 12.4 Sensitive/high-impact domains

When working on authentication, authorization, payments, personal data, destructive operations or production infrastructure, the agent should apply deeper risk analysis. The framework should not claim that a checklist makes a system compliant or secure. It should direct users to relevant specialist review where appropriate.

---

# 13. Documentation Strategy

Documentation is part of the product because users need to understand what the framework can and cannot do.

## Required documents before v1.0

### README.md

Must answer:

- What problem does RIA solve?
- How is it different from a prompt library?
- How does it preserve engineering standards?
- How does adaptive communication work?
- How do I install it?
- Which agents have been tested?
- What are the limitations?

### Philosophy

Explain the problem, mission, principles and non-goals.

### Architecture

Explain the three systems, skill relationships, state separation and runtime decision.

### Installation

Give exact commands, project/global scope explanation, optional skill installation and removal/update steps based on current CLI behaviour.

### Adaptive proficiency

Explain domain-specific evidence, qualitative states, communication changes, user overrides and limitations.

### Privacy and data

Explain what is stored, where it is stored, what is not stored, how the user can inspect/reset it and what persistence limitations exist.

### Skill authoring guide

Provide a standard template, activation guidance, examples, validation steps and review checklist.

### Compatibility

Show tested agents and versions, capabilities, limitations and last verification date.

### Troubleshooting

Cover skill discovery, missing references, profile file access, conflicting instructions and installation issues.

---

# 14. Contribution and Governance Model

Start with lightweight governance. Avoid building a foundation or committee before there is a community.

## 14.1 Contribution types

- Bug reports.
- Agent compatibility reports.
- Improvements to core interaction instructions.
- New engineering skills.
- New evaluation scenarios.
- Corrections to technical references.
- Documentation and translations.

## 14.2 Skill contribution requirements

A new skill proposal should include:

- Problem it solves.
- Activation conditions.
- Why the capability should be a separate skill.
- Required project evidence.
- Engineering principles covered.
- User interaction approach.
- Validation approach.
- Examples and edge cases.
- Potential overlap with existing skills.

## 14.3 Review checklist

- Does it solve a recurring problem?
- Is the technical content accurate and appropriately qualified?
- Does it distinguish facts from assumptions?
- Does it avoid one-size-fits-all technology recommendations?
- Does it respect user agency?
- Does it adapt explanation without lowering quality?
- Does it avoid unnecessary verbosity?
- Does it load supporting references only when needed?
- Does it pass validation and relevant evaluations?

## 14.4 Maturity labels

Use clear maturity labels in the skill catalog:

- `experimental` — early, limited evaluation.
- `preview` — usable but limited compatibility or coverage.
- `stable` — evaluated, documented and supported.
- `deprecated` — retained temporarily for migration, not recommended for new use.

A skill can have a different maturity from the overall framework.

---

# 15. Development Workflow and Project Management

## 15.1 Recommended issue structure

Use milestones aligned with phases. Each issue should contain:

- Problem statement.
- Expected user impact.
- Scope and non-scope.
- Dependencies.
- Acceptance criteria.
- Evaluation scenario, if behaviour changes.
- Documentation impact.

## 15.2 Recommended pull request structure

Every PR should state:

- What changed.
- Why it changed.
- Which skill or reference changed.
- Which scenarios were tested.
- Whether installation or profile behaviour changed.
- Whether compatibility claims changed.
- Known limitations.

## 15.3 Definition of done

A task is not complete merely because the Markdown has been written.

It is complete when:

- The instruction is clear and operational.
- Activation conditions are understandable.
- It does not contradict core principles.
- Supporting references exist and resolve.
- Relevant examples are included.
- Validation passes.
- Relevant behavioural tests are reviewed.
- Documentation and changelog are updated when necessary.

## 15.4 Branching and release process

Use a simple model:

- `main` contains the latest reviewed work.
- Feature branches for changes.
- Pull request validation before merge.
- Git tags for releases.
- Release notes generated or prepared from changelog entries.

A long-lived development branch is not necessary for a small repository unless contributors and release complexity grow.

---

# 16. Risks, Failure Modes and Mitigations

| Risk | Why it matters | Mitigation |
|---|---|---|
| RIA becomes a generic prompt collection | No durable differentiation | Build operational interaction protocols and evaluation scenarios |
| Skills become excessively large | Context overhead and weak activation | Use progressive disclosure and focused references |
| Framework over-questions users | Slows normal development | Risk-proportionate interaction and simple-task evaluations |
| Engineering guidance becomes dogmatic | Can damage project fit | Require project evidence and explain trade-offs |
| Adaptive profile misclassifies a user | Communication becomes patronizing or confusing | Domain-specific qualitative evidence, confidence and overrides |
| User profile does not persist across agents | Feature promise becomes unreliable | Document capability-specific persistence and offer stateless fallback |
| User and project state are mixed | Privacy and context errors | Separate storage, schemas and responsibilities |
| Domain skills contradict one another | Inconsistent recommendations | Core invariants, precedence and cross-skill tests |
| A custom CLI is built too early | Maintenance distracts from core value | Use existing Skills CLI until a real gap is demonstrated |
| Compatibility claims are too broad | Users cannot rely on installation | Maintain tested agent/version matrix |
| The framework increases token usage excessively | Slower and costlier interactions | Load only relevant references and measure overhead |
| Users mistake guidance for guaranteed correctness | Overconfidence in AI-generated output | State limitations; report what was actually inspected and tested |
| Project context becomes stale | Recommendations rely on outdated architecture | Refresh after material changes and treat source code as authoritative |
| Community skills lower quality | Trust and consistency decline | Maturity labels, contribution rules and validation gates |

---

# 17. Scope Control: What to Build First and What to Delay

## Must have before first alpha

- Clear philosophy and invariants.
- One installable core skill.
- Small number of supporting references.
- Basic skill validation.
- Scenario-based manual testing.
- Honest installation documentation.

## Must have before public beta

- Adaptive communication policy.
- Explicit distinction between proficiency and preferences.
- Initial optional profile approach and limitations.
- Project context guidance.
- Initial engineering skill library.
- Evaluation rubrics.
- Tested compatibility matrix.
- Privacy and security documentation.

## Must have before v1.0

- Stable skill contracts and naming.
- Repeatable regression evaluations.
- Clean installation and upgrade testing.
- Clear support and maturity policy.
- Profile schema stability or explicit experimental status.
- No unresolved critical issues in the core experience.

## Delay until after v1.0 unless evidence changes

- Custom installer/CLI.
- Background profile daemon.
- Cross-device profile synchronization.
- Hosted dashboard.
- Team analytics.
- User accounts.
- Model-provider-specific integrations.
- Automated proficiency testing.
- Large framework-specific skill catalogs.
- Telemetry.

---

# 18. First 30 Implementation Tasks

This is the practical execution list to begin development. Complete them in order unless a dependency requires otherwise.

1. Create the GitHub repository.
2. Select the project license.
3. Write the one-paragraph mission.
4. Write the problem statement.
5. Write the non-goals.
6. Write the engineering-quality invariant.
7. Define Engineering Intelligence, Project Intelligence and Adaptive Interaction.
8. Create ADR: Agent Skills first.
9. Create ADR: no required runtime in v1.0.
10. Create ADR: separate user profile and project context.
11. Create the initial repository folders.
12. Add the README skeleton.
13. Add the skill authoring template.
14. Create `skills/right-interaction/SKILL.md`.
15. Write the concise core skill instructions.
16. Write the interaction protocol reference.
17. Write risk calibration guidance.
18. Create five representative evaluation scenarios.
19. Test a simple low-risk request.
20. Test an ambiguous feature request.
21. Test a security-sensitive request.
22. Test a beginner communication profile.
23. Test an advanced communication profile.
24. Refine the core skill based on failures.
25. Add frontmatter validation.
26. Install the core skill into one supported coding agent.
27. Test the skill in a real project.
28. Document installation and limitations.
29. Tag `0.2.0` only when its checkpoint is met.
30. Begin the adaptive communication phase.

---

# 19. Suggested Initial Evaluation Walkthrough

Use the order-shipped notification example as the first end-to-end benchmark because it naturally exercises user intent, project context, background processing, reliability, user communication and post-workstream review.

## User request

“I want customers to receive notifications when their orders are shipped.”

## Expected agent behaviour

### A. Intent

Understand that the desired outcome is customer notification after a valid shipping event. Do not assume email is the only channel unless the user or product context establishes it.

### B. Project inspection

Inspect:

- Order state model.
- Shipping workflow.
- Existing event or domain-service conventions.
- Existing notification channels.
- Background worker or queue infrastructure.
- Customer contact and preference model.
- Relevant tests.

### C. Hidden considerations

Consider only relevant issues, such as:

- What event means “shipped” in this application?
- Can an order transition to shipped more than once?
- Could the notification be duplicated?
- What happens when the provider is unavailable?
- Are retries safe?
- Is notification delivery part of the HTTP request or asynchronous?
- Are customer preferences and contact verification handled?
- How can delivery be observed and tested?

### D. Recommendation

If the project already has a queue, reuse it. If not, evaluate whether the scale and failure requirements justify introducing one. Do not automatically add a new infrastructure dependency for a small application without explaining the operational cost.

### E. Adaptation

For a user unfamiliar with asynchronous processing, explain why the work may be done in the background and what happens if the provider temporarily fails.

For a user who has demonstrated understanding, discuss delivery guarantees, idempotency boundaries, retries, ordering and observability directly.

### F. Approval

Ask the user only about product decisions that materially change the design, such as notification channel or preference behaviour. Recommend sensible defaults for implementation details where appropriate.

### G. Validation

Verify event emission, duplicate prevention, retry behaviour, failure handling and the relevant user-facing result according to the project's architecture.

### H. Post-workstream review

Report:

- What was implemented.
- What was tested.
- Any material limitations.
- Any follow-up risks.
- Any profile evidence only if the user demonstrated a concept independently.

This walkthrough should become a permanent regression scenario. It should be evaluated against both beginner and advanced communication profiles while checking that the underlying engineering recommendations remain consistent.

---

# 20. Final Product Decisions to Lock Before Coding

The following defaults are recommended. Record a decision explicitly if you choose differently.

| Decision | Recommended default | Reason |
|---|---|---|
| Product form | Open-source framework distributed as agent skills | Fastest route to a usable, agent-agnostic experience |
| Initial installer | Existing `skills` CLI | Avoid duplicating installer maintenance |
| Core package | One `right-interaction` skill | Simple first installation and one behavioural entry point |
| Domain knowledge | Optional independent skills | Avoid loading every engineering topic for every task |
| Runtime | Not required for v1.0 | Validate the methodology before building infrastructure |
| Adaptive model | Domain-specific qualitative evidence | Avoid misleading global skill scores |
| Profile storage | Optional local profile | User control and no required cloud account |
| Project context | Separate project-local context | Keep system knowledge apart from personal proficiency |
| Engineering standard | Invariant across proficiency levels | Adapt communication, never quality |
| Teaching style | Contextual and optional | Users are building software, not taking a course |
| Review behaviour | Risk-proportionate | Prevent excessive checklists and friction |
| Telemetry | None by default | Privacy-first and low maintenance |
| First audience | Learners and independent developers | Directly addresses the central problem |
| First release goal | A useful core skill, not a complete knowledge encyclopedia | Prove the central interaction model early |

---

# 21. Definition of Success

Right Interaction with AI will have achieved its initial purpose when a user can install it into a supported coding agent with one command, describe a feature in ordinary language, and receive assistance that:

1. Understands the intended user outcome.
2. Inspects the relevant project context.
3. Identifies important hidden engineering considerations.
4. Recommends an approach suited to the actual project rather than an abstract ideal.
5. Explains the reasoning at a level the user can understand.
6. Preserves high engineering standards regardless of the user's experience.
7. Asks for input only when a real decision or missing requirement warrants it.
8. Validates the implementation honestly.
9. Reviews material consequences after the workstream.
10. Helps the user develop technical judgment through the process of building software.

The long-term ambition is not to make users dependent on RIA. It is to help users become increasingly capable collaborators with AI systems.

**The defining promise remains: AI should adapt to the human without compromising the engineering.**

---

# Appendix A — External Technical References

These references should be rechecked during implementation because specifications, CLIs and agent support can change.

1. **Agent Skills specification** — skill directory structure, `SKILL.md`, frontmatter and optional supporting files: https://agentskills.io/specification
2. **Vercel Agent Skills documentation** — creating, sharing and installing skills: https://vercel.com/docs/agent-resources/skills
3. **Vercel Skills CLI command reference** — installation sources, skill selection, pinning and command behaviour: https://github.com/vercel-labs/skills/blob/main/docs/commands.md
4. **Vercel Agent Skills FAQ** — conceptual explanation and ecosystem guidance: https://vercel.com/blog/agent-skills-explained-an-faq

The product plan is an original proposal. External links are implementation references, not endorsements or guarantees that every agent behaves identically.

# Appendix B — Phase Completion Template

Use this template for every phase milestone.

```markdown
## Phase [number] — [name]

### Objective
[What outcome does this phase establish?]

### Scope
- [Included item]
- [Included item]

### Out of scope
- [Explicitly deferred item]

### Tasks
- [ ] Task one
- [ ] Task two
- [ ] Task three

### Deliverables
- [File, skill, test, documentation, release]

### Acceptance criteria
- [ ] Observable condition one
- [ ] Observable condition two

### Validation evidence
- Tests run:
- Agents tested:
- Scenarios evaluated:
- Known limitations:

### Decisions made
- [Decision and rationale]

### Deferred work
- [Item and reason]

### Release decision
- [ ] Meets checkpoint
- [ ] Does not yet meet checkpoint

### Notes
[Lessons from implementation]
```

# Appendix C — Suggested GitHub Milestones

Create these milestones in the issue tracker:

1. `M0 — Product Definition`
2. `M1 — Architecture and Contracts`
3. `M2 — Repository Foundation`
4. `M3 — Core Interaction Alpha`
5. `M4 — Adaptive Communication`
6. `M5 — Project Intelligence and Domain Skills`
7. `M6 — Evaluation and Compatibility`
8. `M7 — Public Beta`
9. `M8 — Release Candidate`
10. `M9 — v1.0 General Availability`
11. `M10 — Post-v1 Runtime and Ecosystem`

Each milestone should have a clear owner, acceptance criteria, and release checkpoint. Avoid filling milestones with speculative tasks that have no dependency or user-value justification.

---

**End of implementation plan.**
