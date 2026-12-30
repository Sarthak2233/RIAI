# RIAI Independent Session Collaboration

## Product Concept, Architectural Direction, and Adoption Strategy

**Document type:** Concept proposal (not an implementation specification
or accepted ADR; indexed in [docs/proposals/README.md](README.md))\
**Project:** Right Interaction with AI (RIAI)\
**Status:** Proposed — Track 2 (`1.1+` Deferred; not part of v1.0 scope)\
**Baseline reviewed:** RIAI `0.3.0` Optional Profile Preview; `0.4.0`
Project Context Preview is the next stated milestone\
**Core skill slug:** `right-interaction`

------------------------------------------------------------------------

## 1. Executive summary

RIAI currently helps a human work with an AI coding agent by improving
the quality of engineering reasoning and the quality of the interaction.
It helps an agent understand intent, inspect project context, surface
hidden engineering considerations, calibrate its explanation to the
user's demonstrated understanding, preserve user agency, and review
completed work without lowering engineering standards.

This concept proposes a future extension: **RIAI should make
independently opened coding-agent sessions able to collaborate with one
another while preserving a coherent, understandable relationship between
the human, the sessions, and the project.**

The target is not the familiar pattern in which one main agent spawns
subagents and controls them. The target is a set of independently
created main sessions---possibly in different coding products,
terminals, IDEs, providers, or models---that can discover one another,
exchange structured engineering information, coordinate dependencies,
and ask for or provide help.

The human must not become a manual message relay or a full-time
supervisor of every agent conversation. RIAI should give the human a
coherent interaction model for: - talking directly to one session; -
addressing a selected group of sessions; - communicating a project-level
intent and letting RIAI propose relevant recipients; - observing a
concise project activity and decision feed; - intervening when a
decision, risk, conflict, or permission requires human judgment.

The recommended direction is **skill-first, agent-agnostic,
runtime-optional, and progressively interoperable**.

The existing RIAI skill remains the entry point and continues to deliver
its current value without any collaboration runtime. A future optional
collaboration capability may use standard host extension
mechanisms---such as Agent Skills, MCP, command-line tools, and
host-specific lifecycle integrations---to connect sessions to a shared
local-first communication service. The skill teaches compatible agents
how to behave; adapters expose host capabilities; a protocol defines
interoperable messages; an optional runtime provides delivery,
persistence, routing, and coordination. These are distinct
responsibilities.

This proposal does **not** authorize changing the current v1.0 scope,
the accepted ADRs, or the canonical roadmap. The existing
commitments---Agent-Skills-first distribution and no required runtime or
cloud service in v1.0---remain intact. Any future runtime-backed
collaboration release requires explicit product and architecture
decisions, including new ADRs where accepted decisions need to be
extended or superseded.

------------------------------------------------------------------------

## 2. RIAI today: the foundation that must remain intact

### 2.1 Mission

RIAI helps people build software with AI agents by making sound
engineering reasoning accessible, adaptive, contextual, and
understandable---without compromising engineering quality.

Its defining invariant remains:

> **Adapt the explanation, not the engineering standard.**

A learner and an experienced engineer should receive the same rigor of
engineering reasoning. The explanation can adapt; security, privacy,
data integrity, reliability, testing honesty, maintainability,
correctness, and respect for user agency cannot be weakened.

### 2.2 Existing three-system architecture

The collaboration concept must extend---not collapse or replace---the
current separation of responsibilities.

1.  **Engineering Intelligence**
    -   Owns engineering principles, hidden-decision triggers, review
        methods, trade-off framing, and relevant domain reasoning.
    -   Does not own user proficiency assumptions or unverified facts
        about a repository.
2.  **Project Intelligence**
    -   Owns inspection of the actual repository: modules, frameworks,
        conventions, data models, authentication, tests, deployment
        constraints, and known debt.
    -   Separates observed facts from assumptions.
    -   Does not own personal user preferences or generic
        recommendations disconnected from the codebase.
3.  **Adaptive Interaction**
    -   Infers concept-level understanding only from valid evidence.
    -   Adapts vocabulary, depth, examples, and explanation style.
    -   Honors explicit user overrides.
    -   Does not change engineering standards, authorize risky actions,
        or invent project facts.

Multi-session collaboration should be a **coordination capability that
connects these systems**, not a replacement for them. It must preserve
the ownership boundaries above.

### 2.3 Existing behavioral contracts

The collaboration extension must inherit the existing contracts:

-   Intent before implementation.
-   Context before recommendations.
-   Engineering responsibility over literal instruction following.
-   Education alongside execution, without turning normal work into a
    lecture.
-   Long-term project integrity.
-   Risk-proportionate reasoning.
-   Problem-matched expert reasoning without unnecessary complexity.
-   Explicit separation of observed facts, assumptions, recommendations,
    and open decisions.
-   Human approval for high-impact, irreversible, or product-defining
    decisions.
-   Honest reporting of what was actually checked, passed, failed, or
    not verified.

The framework must not confuse agent agreement with correctness.
Multiple sessions agreeing on an incorrect assumption does not make it
true.

### 2.4 Current distribution and release baseline

RIAI is currently distributed as portable Agent Skills. The core skill
is the mandatory entry point; domain skills and supporting references
are loaded progressively when relevant. The project has a local-first,
privacy-conscious design and currently requires no runtime, database,
remote server, or cloud service.

The reviewed README identifies `0.3.0` as the Optional Profile Preview
and `0.4.0` Project Context Preview as the next milestone. The concept
in this document is therefore a **future direction**, not a reason to
divert or silently rewrite the current milestone.

------------------------------------------------------------------------

## 3. The problem this extension addresses

### 3.1 Existing hierarchical delegation is not the target

Many coding agents can spawn subagents or delegate work from one main
session. That is useful, but it is not the problem RIAI is proposing to
solve.

A typical hierarchical pattern looks like:

``` text
Human
  |
  v
Main Session A
  |-- Subagent A1
  |-- Subagent A2
  `-- Subagent A3
```

The subagents are created or managed within the authority and lifecycle
of Main Session A. The main session is normally the coordinator and
aggregation point.

RIAI's target is different:

``` text
Human
  |-------------------|-------------------|
  v                   v                   v
Main Session A       Main Session B      Main Session C
(independent)        (independent)       (independent)
  |                   |                   |
  `-------------------+-------------------'
            RIAI collaboration capability
```

Each session was independently opened by the human or by its host
environment. They may use different coding agents, providers, models,
workspaces, or tools. No permanent parent session is required. They can
communicate horizontally while the human retains project-level
authority.

RIAI may support temporary task coordinators later, but independent
sessions must not be forced into a permanent master/subagent hierarchy.

### 3.2 The actual user problems

**Problem A --- Context silos.** Each independently opened session has
its own conversation and partial understanding of the project. Agents
repeat discovery, make incompatible assumptions, or fail to learn about
another session's decisions.

**Problem B --- Manual message relay.** A human has to copy API
contracts, questions, decisions, errors, and progress reports between
separate sessions.

**Problem C --- Cross-session inconsistency.** One session changes an
interface, schema, dependency, or architectural assumption while another
continues working against an older understanding.

**Problem D --- Fragmented human interaction.** The human must switch
among several agent windows and remember which session owns which
workstream.

**Problem E --- Attention overload.** If every agent message is
surfaced, the human is flooded. If messages are hidden, important
blockers and decisions may be missed.

**Problem F --- Unclear authority and routing.** When the human gives an
instruction, it is not obvious whether it belongs to one session, a
group, or the whole project. An arbitrary routing choice could cause
unintended work.

**Problem G --- Uneven host capabilities.** Existing coding agents
expose different extension points. Some can call tools but cannot be
reliably awakened in the background. Some expose hooks or extensions;
others do not. RIAI cannot assume identical capabilities.

### 3.3 The product opportunity

RIAI can connect its existing human-aware engineering interaction model
to cross-session collaboration. The differentiator is not simply that
agents can send messages. It is that collaboration remains:

-   grounded in actual project context;
-   proportionate to risk;
-   understandable to the human;
-   traceable to evidence and decisions;
-   compatible with existing coding agents;
-   governed by explicit permissions and human authority;
-   low-friction rather than a new stream of agent chatter.

------------------------------------------------------------------------

## 4. Product vision and positioning

### 4.1 Proposed vision

**RIAI helps humans and independently operating AI coding sessions work
together as a coherent engineering environment---without replacing the
coding agents, centralizing all reasoning in one master agent, or hiding
consequential decisions from the human.**

### 4.2 What RIAI is

RIAI remains an agent-agnostic engineering intelligence and interaction
framework distributed primarily through portable Agent Skills. In a
future optional collaboration mode, it also provides a common way for
compatible sessions to exchange engineering context and coordinate work.

### 4.3 What RIAI is not

The extension must not turn RIAI into:

-   a replacement IDE or coding agent;
-   a model provider or model-hosting platform;
-   a mandatory central autonomous coding agent;
-   a generic swarm framework whose primary objective is spawning as
    many agents as possible;
-   a hosted employee-monitoring or team-surveillance product;
-   a requirement that every supported host expose the same internal
    session APIs;
-   a system that silently copies full transcripts between agents;
-   a system where consensus substitutes for testing, evidence, or
    engineering judgment.

### 4.4 Relationship to the existing product

The collaboration capability is additive and optional. A user who
installs only the core `right-interaction` skill should continue to
receive RIAI's existing single-session benefits. Collaboration should
not be required for the core skill to function.

------------------------------------------------------------------------

## 5. Core conceptual model

The architecture must distinguish the following entities. They are
related, but not interchangeable.

### 5.1 Agent

An **agent** is the coding product or agent implementation, such as
Claude Code, Codex, Cursor, Antigravity, or another compatible
environment. An agent is not necessarily one running conversation.

### 5.2 Session

A **session** is one independently opened, running or resumable
interaction instance of an agent. A single agent product can have many
sessions. Each session has its own conversation context and may have its
own working directory, task, permissions, and lifecycle.

A session may be: - active and able to invoke tools; - idle but
resumable; - temporarily unavailable; - closed; - disconnected from the
collaboration runtime.

RIAI must not assume a session is continuously executing or can be woken
remotely.

### 5.3 Subagent

A **subagent** is a worker spawned or managed by another session through
a host's native delegation mechanism. It is not automatically an
independent RIAI session. RIAI may observe or integrate subagents where
supported, but the initial collaboration target is independently opened
main sessions.

### 5.4 Project

A **project** is a logical engineering workspace or repository identity
to which sessions may be associated. A project can contain multiple
workstreams and sessions. Project membership must be explicit or
confirmed; matching directory names alone should not silently establish
trust.

### 5.5 Workstream and task

A **workstream** is a coherent area of work, such as backend
authentication or frontend integration. A **task** is a bounded unit of
work with an owner, expected outcome, dependencies, and status. A task
can be discussed by multiple sessions, but file ownership and write
permissions must be explicit.

### 5.6 Message, event, proposal, and decision

-   **Message:** a communication addressed to a session or group.
-   **Event:** a fact that something happened, such as a session
    registering, task completing, or validation failing.
-   **Proposal:** a suggested change, contract, or decision that may
    require review.
-   **Decision:** an accepted resolution with an owner, rationale,
    scope, and provenance.

A message is not automatically a project fact. A proposal is not an
approved decision. An event does not necessarily authorize action.

### 5.7 Coordination intelligence

**Coordination Intelligence** is a framework capability, not necessarily
another coding-agent session. It helps route human intent, track
dependencies, summarize activity, identify stale assumptions, and
surface conflicts. Initially, much of it should be deterministic and
policy-driven. LLM-based interpretation can be optional and bounded.

It must not become a mandatory permanent parent agent or silently
acquire authority to make product-defining decisions.

------------------------------------------------------------------------

## 6. Design principles for independent-session collaboration

1.  **Preserve independent sessions.** A session remains a first-class
    peer; no permanent master session is required.
2.  **Human authority remains explicit.** Agents may propose, discuss,
    and coordinate, but consequential decisions follow RIAI's existing
    autonomy and approval boundaries.
3.  **Project context is grounded.** Shared context must distinguish
    observed repository facts, agent claims, assumptions, and approved
    decisions.
4.  **Share the minimum relevant context.** Do not broadcast entire
    transcripts or all project memory by default.
5.  **Communication is structured and traceable.** Messages should have
    identity, scope, purpose, correlation, timestamps, and delivery
    state.
6.  **Host capabilities are declared, not assumed.** A tool-call-only
    agent must not be represented as supporting background wake-up.
7.  **Human attention is a limited resource.** Summarize routine
    collaboration; escalate only meaningful blockers, conflicts, risks,
    and approvals.
8.  **No silent cross-session writes.** Messages and proposals do not
    grant permission to modify another session's files or workspace.
9.  **No consensus-as-proof.** Engineering claims still require
    appropriate evidence and validation.
10. **Local-first by default.** Prefer local communication and storage
    for the first runtime-backed prototype; remote collaboration is a
    separate security and product decision.
11. **Progressive adoption.** A skill-only installation remains useful;
    runtime-backed features are an optional layer.
12. **Graceful degradation.** If a host cannot receive messages
    asynchronously, use an inbox/polling or next-interaction model and
    clearly disclose the limitation.

------------------------------------------------------------------------

## 7. Proposed product experience

The human should not need to understand message brokers, adapters,
protocols, or session topology to use RIAI.

The product should provide three complementary interaction modes and a
unified activity view.

### 7.1 Direct session interaction

The human addresses one session explicitly.

Example:

``` text
@backend-session Explain the authentication flow and
identify any unresolved security assumptions.
```

Only the selected session receives the instruction. The human can
continue using the host's native interface. A future dashboard may
provide a unified way to open or focus that session, but it should not
pretend to replace the host conversation.

### 7.2 Selected-group interaction

The human addresses a deliberately selected set of sessions.

Example:

``` text
@backend @frontend Agree on the request and response
contract for the login endpoint. Report disagreements.
```

RIAI should make the recipient set visible before dispatch when
ambiguity or risk exists. Sessions may communicate with one another, but
the human can inspect the discussion and resulting proposal.

### 7.3 Project-level interaction

The human expresses an outcome without necessarily knowing which
sessions should receive it.

Example:

``` text
The authentication flow is changing to OAuth.
Assess which workstreams are affected and propose a
coordinated update plan.
```

Coordination Intelligence identifies candidate recipients using declared
session metadata, workstream ownership, project context, and
dependencies. It should show the proposed routing and rationale. For
ambiguous or high-impact instructions, it asks the human to confirm
before dispatch.

Project-wide does not mean blindly broadcast to every session. It means
evaluate project relevance and route to the sessions that need to know.

### 7.4 Oversight and activity view

The human receives a concise view of: - active, idle, disconnected, and
unavailable sessions; - each session's declared workstream and current
task; - important messages and handoffs; - completed work and validation
evidence; - blockers and unresolved conflicts; - stale contracts or
assumptions; - decisions awaiting human approval.

The activity view should be a digest of meaningful events, not a raw
transcript firehose. Full message history remains inspectable when the
human needs it.

### 7.5 Decision inbox

A dedicated decision inbox collects matters that genuinely need human
judgment: - high-impact architectural choices; - destructive or
irreversible actions; - permission requests; - conflicting proposals
without a safe default; - changes to shared contracts; - security,
privacy, or data-integrity concerns; - unresolved ownership conflicts.

Each item should state the decision, affected sessions/workstreams,
observed facts, assumptions, options, recommendation, trade-offs, risk
tier, and what happens if no decision is made.

### 7.6 Attention management

Not every agent-to-agent message should interrupt the human.

Proposed visibility classes:

  -----------------------------------------------------------------------
  Class                   Human experience        Examples
  ----------------------- ----------------------- -----------------------
  Routine coordination    Stored in the           A session shares a
                          session/project         non-blocking
                          activity history        implementation detail

  Digest-worthy update    Included in a           Task completed,
                          consolidated update     contract published,
                                                  tests passed

  Attention required      Added to the            Dependency conflict,
                          decision/blocker inbox  missing requirement,
                                                  failed integration

  Urgent escalation       Prominent notification  Credible critical
                          through an available    security or
                          host/interface          data-integrity issue
  -----------------------------------------------------------------------

Urgency must be evidence-based and risk-proportionate. A session should
not be able to mark every message urgent to bypass attention controls.

### 7.7 Active conversation and competing events

If the human is actively interacting with Session A while Session B
completes work and Session C encounters a blocker: - preserve the active
conversation with A; - record B's completion in the activity feed; -
queue C's blocker for attention according to severity; - do not
interrupt for routine events; - provide a consolidated update at an
appropriate boundary.

The framework should distinguish a notification from an authorization
request. A notification does not grant permission to act.

------------------------------------------------------------------------

## 8. Human-to-session routing model

Routing is a core product behavior and must be explicit.

  -----------------------------------------------------------------------
  Routing scope           Meaning                 Default behavior
  ----------------------- ----------------------- -----------------------
  Direct                  One named session       Deliver only to that
                                                  session

  Selected group          Explicit set of         Deliver to selected
                          sessions                members

  Project-routed          Relevant sessions       Show recipients and
                          inferred from intent    rationale; confirm when
                          and project metadata    ambiguous or
                                                  consequential

  Broadcast               All sessions in a       Explicit opt-in; not
                          project                 the default
  -----------------------------------------------------------------------

### 8.1 Routing rules

-   Explicit recipient mentions take precedence over inferred
    recipients.
-   The framework must not silently route a vague instruction to every
    session.
-   A session's declared role or capability is a hint, not proof of
    expertise or ownership.
-   Project membership and message permissions must be checked before
    dispatch.
-   If routing confidence is low, ask one focused clarification or
    present the candidate recipients.
-   High-impact instructions require confirmation of both the intended
    action and the recipient scope.
-   A session may reject or defer a request and state why.
-   A message to a session does not automatically authorize code
    execution or file changes.

### 8.2 Example routing interaction

Human:

> Update authentication to support OAuth.

RIAI:

> This appears to affect the backend authentication implementation,
> frontend login flow, and integration tests. I propose routing the
> request to those three sessions. The database research session does
> not appear directly affected. Confirm recipients?

The human can approve, edit, or cancel the proposed routing.

------------------------------------------------------------------------

## 9. Agent-to-agent collaboration model

The initial goal is useful, bounded communication---not unrestricted
autonomous swarming.

### 9.1 Supported interaction patterns

1.  **Information request:** one session asks another for a known fact,
    contract, or status.
2.  **Contract publication:** a session publishes an API, schema,
    interface, or dependency contract.
3.  **Clarification:** a receiving session asks about an ambiguity or
    assumption.
4.  **Task handoff:** a session proposes transferring a bounded task,
    subject to acceptance and permissions.
5.  **Review request:** one session asks another to review a change or
    reasoning.
6.  **Blocker report:** a session reports a dependency or missing
    decision.
7.  **Conflict report:** sessions identify incompatible assumptions or
    changes.
8.  **Decision proposal:** sessions submit alternatives and evidence for
    human or policy-governed resolution.
9.  **Status update:** a session reports progress and validation state.

### 9.2 Example

``` text
Session A (backend):
Publishes POST /auth/login contract v2.

Runtime:
Records the contract event and identifies sessions
subscribed to the authentication workstream.

Session B (frontend):
Receives an available inbox item, reads the contract,
and asks whether refresh tokens use cookies.

Session A:
Responds with the observed implementation and marks
the cookie behavior as verified.

Session C (testing):
Receives the contract update and revises its test plan.

RIAI:
Marks the old contract as superseded, records the new
contract reference, and surfaces any unresolved mismatch.

Human:
Sees a concise summary and intervenes only if a
decision or risk needs attention.
```

### 9.3 Negotiation and disagreement

Sessions may challenge each other's proposals, but negotiation must be
evidence-oriented. A useful disagreement record includes: - the question
being decided; - each proposal; - supporting evidence; - assumptions and
unknowns; - trade-offs and risks; - affected components and sessions; -
recommendation, if one can be justified; - required approver; - final
decision and rationale.

Do not use simple majority voting. The number of agents supporting a
proposal is not evidence of correctness.

------------------------------------------------------------------------

## 10. Compatibility with existing coding agents

### 10.1 Compatibility objective

RIAI must integrate with existing coding agents rather than reimplement
them. Claude Code, Antigravity, Cursor, Codex, OpenCode, and future
products should retain their native model selection, user interface,
execution engine, tools, terminal, permissions, and session lifecycle.

RIAI supplies additional behavior and collaboration capability through
mechanisms the host already supports.

### 10.2 Skill is the behavioral entry point, not the transport

An Agent Skill can teach an agent: - when to inspect its RIAI inbox; -
how to identify and describe its current task; - how to formulate
structured messages; - how to distinguish a request from a decision; -
how to handle incoming collaboration; - when to escalate to the human; -
how to preserve RIAI's engineering and governance principles.

However, a skill alone cannot guarantee that a message is delivered to
an idle session, wake a closed session, or inject content into an
arbitrary host conversation.

This distinction must be explicit in product claims and documentation.

### 10.3 Layered integration model

The proposed integration stack has four layers:

**Layer 1 --- Agent Skills** - Portable `SKILL.md` and on-demand
references. - Provides RIAI behavioral instructions. - Can work without
any runtime. - Remains the default distribution path.

**Layer 2 --- Common tool interface** - MCP where the host supports it,
and/or a small CLI/API interface. - Exposes operations such as
registering a session, reading an inbox, sending a message, publishing a
contract, reporting status, and requesting approval. - MCP is a useful
integration mechanism, not the collaboration protocol itself.

**Layer 3 --- Host adapters** - Translate host-specific tool
configuration, hooks, events, and lifecycle information into the common
RIAI capability model. - Keep host-specific details outside the core
protocol. - Declare supported and unsupported capabilities honestly.

**Layer 4 --- Optional collaboration runtime** - Maintains session
registry, project membership, message routing, durable message state,
subscriptions, permissions, and coordination metadata. - May initially
run locally. - Is not required for skill-only use.

### 10.4 Adapter capability declaration

RIAI should use an evidence-based capability model. An adapter must
declare what the host integration can actually do.

Illustrative capability record:

``` yaml
adapter: example-agent
capabilities:
  skill_loading: verified
  tool_invocation: verified
  send_message: verified
  read_inbox: verified
  background_receive: unsupported
  lifecycle_hooks: partial
  session_wakeup: unsupported
  session_identity: adapter_generated
  workspace_identity: host_reported
```

Possible capability dimensions: - skill installation/loading; - tool
invocation; - outbound message support; - inbox retrieval; - background
message delivery; - lifecycle hooks/events; - session identity
discovery; - workspace/project identity; - task handoff; - user
notification; - session wake-up or resume.

Use evidence labels such as `verified`, `partial`, `not tested`, and
`unsupported`. Do not infer support from marketing claims or generic MCP
support.

### 10.5 Delivery modes and graceful degradation

Different hosts will support different levels of message reception.

  -----------------------------------------------------------------------
  Delivery mode           Meaning                 User-facing claim
  ----------------------- ----------------------- -----------------------
  On-demand inbox         Agent reads messages    Messages are available
                          when it next invokes    on the next check
                          RIAI tools or follows   
                          its workflow            

  Interaction-boundary    Supported hook or agent Messages are checked at
  check                   instruction checks      supported boundaries
                          inbox at defined points 

  Background notification Local bridge can notify Notifications are
                          the host or user        available; agent
                          independently           wake-up is not implied

  Native wake/resume      Host explicitly         Only claim after
                          supports safe session   end-to-end verification
                          wake-up or resumption   
  -----------------------------------------------------------------------

Do not conflate background notification with background agent execution.
If the host cannot receive a message while idle, RIAI should show it as
pending until the session checks its inbox.

### 10.6 Why adapters matter

The core protocol should not know how Claude Code, Antigravity, Cursor,
or Codex internally represents a conversation. An adapter maps host
concepts to RIAI concepts. If a new agent supports the required standard
tool mechanism, adoption may be mostly configuration and testing. If it
exposes only a proprietary extension API, it may require a dedicated
adapter.

No host should be advertised as fully compatible until the relevant
integration dimensions have been tested.

------------------------------------------------------------------------

## 11. Proposed logical architecture

The collaboration capability should connect to the existing RIAI systems
without taking over their responsibilities.

``` text
                        HUMAN
                          |
              Human Interaction Surface
        (direct / group / project / oversight)
                          |
                Coordination Intelligence
        (routing, attention, dependencies, summaries)
                          |
        +-----------------+------------------+
        |                 |                  |
  Session Registry   Message Service   Decision Service
        |                 |                  |
        +-----------------+------------------+
                          |
                RIAI Collaboration Protocol
                          |
        +-----------------+------------------+
        |                 |                  |
    MCP Server         CLI/API         Host Adapters
        |                 |                  |
   +----+---------+-------+-------+----------+
   |              |               |          |
Claude Code   Antigravity       Cursor      Codex
Session A     Session B         Session C   Session D

Existing RIAI foundations remain connected:
- Engineering Intelligence
- Project Intelligence
- Adaptive Interaction
```

### 11.1 Responsibilities

**Session Registry** - Registers sessions and their declared
capabilities. - Associates sessions with a confirmed project and
workstream. - Tracks lifecycle state and last-seen time. - Expires stale
registrations and handles reconnection. - Does not assume a session is
continuously alive.

**Message Service** - Accepts, validates, stores, routes, and
acknowledges messages. - Supports direct and group addressing. -
Maintains correlation IDs and delivery state. - Applies project and
session permissions.

**Project/Context Service** - Makes relevant project context
discoverable. - Tracks contracts, approved decisions, assumptions, and
context freshness. - References source files or evidence where
available. - Avoids copying full conversation histories.

**Task and Dependency Service** - Tracks bounded tasks, ownership,
dependencies, blockers, and handoffs. - Does not silently reassign work
or grant write permissions.

**Decision Service** - Records proposals, challenges, approvals,
rejections, and rationale. - Applies risk and approval policy. - Keeps
proposals distinct from accepted decisions.

**Coordination Intelligence** - Suggests recipients and relevant
context. - Produces summaries and attention classifications. - Detects
likely stale contracts and conflicting claims. - Starts with
deterministic rules where possible. - Does not become a mandatory master
coding agent.

**Human Interaction Surface** - Provides direct, group, project, and
oversight modes. - Displays routing before consequential dispatch. -
Offers activity and decision views. - Can initially be a CLI or existing
host interface; a dedicated dashboard is not a prerequisite.

### 11.2 Keep the original three-system boundaries

-   Engineering Intelligence evaluates technical claims and risks.
-   Project Intelligence grounds collaboration in repository facts.
-   Adaptive Interaction makes the human-facing explanations
    understandable.
-   Collaboration infrastructure transports and coordinates information;
    it does not redefine engineering truth or user proficiency.

------------------------------------------------------------------------

## 12. Protocol concept

A common protocol is required so sessions can exchange messages without
knowing each other's vendors.

The first protocol should be deliberately small. It should define
identity, addressing, message types, correlation, acknowledgement,
delivery state, and permissions before attempting advanced
orchestration.

### 12.1 Message envelope

Illustrative shape:

``` json
{
  "protocol_version": "0.1",
  "message_id": "msg_01J...",
  "conversation_id": "conv_01J...",
  "project_id": "project_...",
  "from_session_id": "session_backend",
  "to": {
    "type": "session",
    "ids": ["session_frontend"]
  },
  "type": "contract_update",
  "created_at": "2026-12-30T10:00:00Z",
  "correlation_id": "task_auth_...",
  "requires_response": true,
  "expires_at": null,
  "payload": {
    "title": "Authentication API contract",
    "summary": "Login response contract updated to v2",
    "evidence_refs": [],
    "assumptions": [],
    "requested_action": "Review compatibility"
  }
}
```

This is illustrative, not a finalized schema. The protocol must define
validation, size limits, versioning, error semantics, and trust
boundaries before implementation.

### 12.2 Initial message types

-   `request`
-   `response`
-   `status`
-   `contract_update`
-   `proposal`
-   `challenge`
-   `review_request`
-   `review_result`
-   `handoff_offer`
-   `handoff_accept`
-   `blocker`
-   `conflict`
-   `decision`
-   `approval_request`
-   `approval_result`
-   `notification`

Keep the first release small; add message types only when a real
workflow requires them.

### 12.3 Delivery states

At minimum distinguish: - `accepted` --- runtime accepted and persisted
the message; - `routed` --- recipients were resolved; - `available` ---
message is in the recipient inbox; - `delivered` --- recipient adapter
confirms retrieval or host delivery; - `acknowledged` --- recipient
explicitly acknowledged it; - `responded` --- a response was recorded; -
`expired` --- message expired before action; - `rejected` --- recipient
or policy rejected it; - `failed` --- delivery failed.

Do not label a message `delivered` merely because the runtime stored it.
Do not label it `read` unless the host can provide reliable evidence.

### 12.4 Protocol design requirements

-   Versioned, schema-validated messages.
-   Stable session and project identifiers.
-   Idempotency for retryable operations.
-   Correlation between requests and responses.
-   Bounded payload size and rate limits.
-   Expiration and stale-message handling.
-   Explicit acknowledgement semantics.
-   Authorization at the project and session boundary.
-   Clear distinction between agent-authored claims and
    repository-verified facts.
-   No raw transcript requirement.
-   Loop, hop, and turn-budget caps (`max_hops`, per-conversation turn
    limit, and TTL) so two sessions cannot enter infinite ping-pong
    review loops or blow up token usage.
-   Forward-compatible optional fields and documented version
    negotiation.

------------------------------------------------------------------------

## 13. Human authority, autonomy, and governance

The existing RIAI risk model remains authoritative: `low`, `moderate`,
`high`, and `destructive`.

Collaboration must not create a loophole where an action that requires
human approval in a single session becomes permissible because multiple
agents requested it.

### 13.1 Authority model

**Human** - Owns product intent and consequential decisions. - Can
approve, reject, redirect, pause, or disconnect collaboration. - Can
override routing and attention preferences.

**Session** - Owns its local reasoning and execution within its host
permissions. - Can ask, propose, challenge, accept, reject, or report. -
Cannot grant itself authority over another session's workspace.

**Runtime** - Enforces identity, routing, access, message limits, and
approval state. - Does not decide that a proposal is technically correct
simply because agents agree.

**Coordination Intelligence** - Recommends routing and resolutions. -
Must identify assumptions and uncertainty. - Cannot silently approve
high-impact, irreversible, or product-defining decisions.

### 13.2 Decision classes

  -----------------------------------------------------------------------
  Decision/action                     Suggested policy
  ----------------------------------- -----------------------------------
  Low-risk information exchange       Automatic within project
                                      permissions

  Routine status and contract         Automatic, with traceable record
  notification                        

  Bounded task handoff                Recipient acceptance and task-scope
                                      validation

  Non-destructive implementation      Governed by the host's existing
  within an approved task             permissions and project policy

  Shared interface or architecture    Proposal and review; human approval
  change                              when product-defining or high
                                      impact

  Destructive, irreversible,          Explicit human approval; no
  production, or sensitive-data       implicit approval through agent
  action                              consensus

  Cross-project communication         Deny by default; require explicit
                                      trust and authorization
  -----------------------------------------------------------------------

### 13.3 Human control must be actionable

The human must be able to: - pause or disconnect a session; - revoke a
session's project membership; - stop a message or task route where still
possible; - reject a proposal; - mark a decision as authoritative; -
inspect why a recipient was selected; - inspect what context was
shared; - see whether an action was actually executed or merely
proposed.

------------------------------------------------------------------------

## 14. Privacy and security model

The current RIAI privacy principles must extend to collaboration. A
shared runtime creates additional trust boundaries and must be treated
as a meaningful security feature, not a simple messaging convenience.

### 14.1 Default privacy posture

-   Prefer a local runtime for the first collaboration prototype.
-   Do not require a hosted profile service or telemetry backend.
-   Do not store raw agent transcripts by default.
-   Share only task-relevant context and explicit evidence references.
-   Never include secrets, credentials, tokens, or personal profile data
    in shared messages.
-   Keep user interaction profiles separate from project context.
-   Make project-shared context optional and sanitized.
-   Document retention, deletion, and backup behavior.

### 14.2 Threats to address

1.  **Session impersonation:** a process claims another session's
    identity.
2.  **Cross-project leakage:** messages or context are routed to the
    wrong project.
3.  **Prompt injection through messages:** one agent sends malicious
    instructions disguised as project context.
4.  **Privilege escalation:** a message is interpreted as permission to
    execute an action.
5.  **Sensitive-data disclosure:** logs or messages expose credentials,
    PII, or private files.
6.  **Replay and duplicate delivery:** old messages trigger repeated or
    stale actions.
7.  **Stale or poisoned context:** an unverified claim becomes treated
    as an approved project fact.
8.  **Notification abuse:** sessions flood the human with low-value or
    falsely urgent events.
9.  **Workspace collision:** multiple sessions modify overlapping files
    or shared state.
10. **Compromised adapter/runtime:** a local integration exposes project
    data or command execution.
11. **Loopback impersonation & browser DNS-rebinding/CSRF:** if any local
    MCP/API endpoint binds HTTP on `localhost`, another local process
    could impersonate a session, or a malicious browser tab could forge
    requests to `127.0.0.1` unless every request requires a per-session
    auth token plus strict `Origin` and `Host` header validation.
12. **Infinite ping-pong / token-budget exhaustion:** unguarded peer
    reviews or clarification loops between sessions can spin indefinitely
    unless capped by protocol `max_hops`, turn budgets, and TTLs.

### 14.3 Trust treatment of incoming messages

Treat incoming session content as untrusted input (defending against
**2-hop prompt injection / confused-deputy chains**, e.g., Session A
reading untrusted repository text and forwarding it to Session B as a
`"contract update"`). It may inform reasoning but must not override: -
system or host instructions; - RIAI governance; - project security
policy; - human decisions; - verified repository facts.

A session's message should never be able to silently modify another
session's instructions or grant permissions.

### 14.4 Workspace and write isolation

Communication does not equal shared filesystem access. A future
collaboration runtime should initially coordinate work and share
references, not mediate arbitrary cross-session file writes. For real
concurrent file edits across independent sessions, **use isolated Git
worktrees / separate branches per session** as the safe baseline rather
than sharing a single live working tree; shared-tree edits remain a
separate conflict-management problem requiring explicit ownership,
change detection, and validation.

------------------------------------------------------------------------

## 15. Technical strategy: standards and implementation boundaries

RIAI should reuse existing standards where they fit, without confusing
their roles.

### 15.1 Agent Skills

Use the Agent Skills format for portable behavioral instructions and
progressive disclosure. It is the current distribution foundation and
should remain useful without a runtime.

### 15.2 MCP

MCP can expose RIAI tools and resources to hosts that support MCP. It is
a useful integration surface for operations such as: - register or
inspect the current session; - list project sessions; - read inbox; -
send message; - publish or retrieve a contract; - report task status; -
create a proposal; - request human approval.

MCP is not, by itself, a guarantee of background delivery, session
wake-up, or cross-host message persistence. Those behaviors depend on
the host and optional runtime.

### 15.3 CLI and local API

A CLI can provide a fallback and debugging surface for hosts with weaker
MCP support. A local API can serve adapters and a future dashboard.
These should call the same protocol/service layer rather than implement
separate business logic.

### 15.4 A2A and other agent protocols

Evaluate A2A for interoperability with independent agents and agent/task
discovery. Do not adopt it wholesale without mapping its semantics to
RIAI's project context, human approval, privacy, and risk model. RIAI
may use or bridge an external protocol while retaining its own
governance contract.

### 15.5 Transport

Start with a simple local transport appropriate to the first prototype.
The protocol should remain transport-independent so that a future
implementation can support local IPC, HTTP, WebSocket, or a message
broker if evidence justifies it.

Do not introduce distributed infrastructure such as NATS, Redis, or a
hosted broker before the local two-session workflow proves a need.

### 15.6 Local runtime deployment

The first runtime-backed proof of concept should run on one developer
machine and serve sessions belonging to one explicitly selected project.
A single process and a small local persistence mechanism are likely
sufficient. Choose the implementation stack only after validating host
integration and delivery semantics.

**Repository packaging recommendation:** When Phase D begins, place any
optional MCP server, local IPC/HTTP runtime, or adapter daemon in a
**separate companion repository (`Sarthak2233/riai-collab`)** outside
`Sarthak2233/RIAI`. Keeping runtime code out of the skills repository
keeps skill-only installs lean and avoids triggering stricter automated
security-scanner flags on pure-Markdown skill packages (such as
`skills.sh` audits).

------------------------------------------------------------------------

## 16. Adoption and installation experience

The product must remain skill-first. Collaboration is an optional
capability layered on top.

### 16.1 Skill-only installation

The current install path remains conceptually unchanged:

``` bash
pnpm dlx skills add Sarthak2233/RIAI --skill right-interaction
```

This provides the existing RIAI interaction behavior. It does not imply
that cross-session communication is available.

### 16.2 Optional collaboration setup

A future setup flow may look like:

``` bash
# Illustrative future commands only; not implemented
riai collaboration init
riai collaboration start
riai session register
riai status
```

The CLI should: 1. check the local runtime and project identity; 2.
detect or guide the user through supported host integrations; 3.
configure the appropriate MCP/tool connection where supported; 4.
register a session using a host adapter; 5. ask the user to confirm
project association; 6. display the adapter's verified capabilities; 7.
test outbound messaging and inbox retrieval; 8. explain whether
background delivery or wake-up is unsupported.

Do not require a custom installer for the current skill-only experience.
The existing Agent Skills ecosystem remains the default until there is
evidence that its limitations block adoption.

### 16.3 Progressive adoption tiers

  -----------------------------------------------------------------------
  Tier                    User installs           Capability
  ----------------------- ----------------------- -----------------------
  0 --- Skill only        Core RIAI skill         Single-session adaptive
                                                  engineering interaction

  1 --- Local tools       Skill plus compatible   Manual or
                          MCP/CLI tools           interaction-boundary
                                                  session messaging

  2 --- Local             Optional local runtime  Persistent registry,
  collaboration           plus adapters           inbox, routing, and
                                                  activity feed

  3 --- Rich host         Host-specific           Better lifecycle events
  integration             hooks/extensions where  and notifications
                          verified                

  4 --- Distributed       Future secured remote   Cross-machine
  collaboration           runtime                 collaboration, only
                                                  after security and
                                                  operational
                                                  requirements are proven
  -----------------------------------------------------------------------

A user should always know which tier they are using and which
capabilities are actually available.

------------------------------------------------------------------------

## 17. Illustrative end-to-end scenario

**Project:** A task management application\
**Sessions:** independently opened Claude Code backend session, Codex
frontend session, and another agent session responsible for testing.

1.  The human registers each session with the same explicitly confirmed
    project.
2.  Each adapter declares its capabilities. The frontend session may
    support tool-based inbox retrieval but not background wake-up.
3.  The human assigns backend, frontend, and testing workstreams.
4.  The backend session inspects the repository and publishes an
    authentication API contract with evidence references and unresolved
    assumptions.
5.  The runtime makes the contract available to the frontend and testing
    sessions.
6.  The frontend session retrieves the message on its next supported
    interaction and asks a clarification.
7.  The backend session responds with the observed behavior and a source
    reference.
8.  The testing session reports that the contract conflicts with an
    existing test fixture.
9.  RIAI records a conflict and surfaces a concise summary in the
    project activity feed.
10. If the resolution is routine and already covered by an approved
    contract, the sessions can proceed within their permissions. If it
    changes a product-defining or high-impact decision, RIAI requests
    human approval.
11. The human can address one session directly, send a group
    instruction, or issue a project-level instruction with visible
    proposed routing.
12. RIAI tracks the contract version, decision, validation evidence, and
    remaining blockers.
13. Each session reports what it actually changed and tested. RIAI does
    not claim that integration passed unless the relevant tests ran.

The human does not need to copy messages between windows or read every
routine exchange. They can inspect the complete discussion when needed
and intervene at meaningful decision boundaries.

------------------------------------------------------------------------

## 18. Phased realization strategy

This is a proposed capability progression, not a replacement for the
canonical `ROADMAP.md`. It must be reconciled with the existing 18-phase
roadmap through the normal governance process. The current `0.4.0`
Project Context Preview should not be silently displaced.

### Phase A --- Validate the problem and interaction model

**Goal:** Prove that independent main sessions---not spawned
subagents---are the target and that the human interaction model is
understandable.

Work: - document user journeys for direct, group, project, and oversight
interaction; - distinguish session, agent, subagent, project,
workstream, and task; - define human authority and routing rules; -
identify which messages should be hidden, summarized, or escalated; -
test a manual two-session workflow before building infrastructure.

Exit criteria: - users can explain which session receives a human
instruction; - the human can inspect collaboration without manually
relaying messages; - the concept does not require a permanent master
session; - the current RIAI skill-only experience remains unchanged.

### Phase B --- Compatibility and host capability research

**Goal:** Establish what existing coding agents can actually support.

Work: - inspect current official extension mechanisms for each target
host; - test Agent Skills loading; - test MCP tool invocation; - test
session identity and project association; - test inbox retrieval; - test
hooks, lifecycle events, notifications, and wake-up separately; - create
an evidence-only compatibility matrix.

Suggested initial targets: - Claude Code; - Antigravity; - Codex; -
Cursor; - one additional open-source or extensible agent.

Exit criteria: - at least two independently opened main sessions from
different host environments can invoke a shared test tool interface; -
each host's limitations are documented; - no unverified background
delivery claims are made.

### Phase C --- Define the protocol and threat model

**Goal:** Specify the minimum safe common language before implementing a
runtime.

Work: - define session and project identity; - define message envelope
and initial message types; - define delivery and acknowledgement
states; - define project membership and authorization; - define payload
limits, expiration, idempotency, and versioning; - define trust
treatment for incoming agent content; - define privacy and retention
rules.

Exit criteria: - schemas validate representative messages; - duplicate
and stale message behavior is specified; - cross-project routing is
denied by default; - incoming messages cannot grant execution
permission.

### Phase D --- Two-session local proof of concept

**Goal:** Prove actual cross-session communication with minimal
infrastructure.

Work: - build a small local message service; - implement session
registration; - implement direct message send and inbox retrieval; -
connect two independent main sessions through adapters; - support
acknowledgements and correlation IDs; - provide a basic CLI for
inspecting session and message state.

Exit criteria: - Session A can send a structured message to
independently opened Session B; - Session B can retrieve and respond; -
neither session needs to be spawned by the other; - delivery state is
honest and observable; - runtime restart and session reconnection do not
silently lose persisted messages.

### Phase E --- Human interaction and attention management

**Goal:** Prevent collaboration from overwhelming the human.

Work: - implement direct and selected-group addressing; - implement
project-level recipient suggestions; - add activity feed and decision
inbox; - add routine/digest/attention/urgent classifications; - add
active-conversation-aware notification behavior; - allow pause, reject,
redirect, and inspect actions.

Exit criteria: - the human can unambiguously address one session or a
group; - inferred routing is visible and confirmable; - routine
exchanges do not create unnecessary interruptions; - consequential
decisions reach the human with context and rationale.

### Phase F --- Shared project context and contracts

**Goal:** Reduce inconsistent assumptions across sessions.

Work: - represent observed project facts, assumptions, contracts, and
approved decisions separately; - publish versioned contracts and
evidence references; - notify affected sessions when a contract
changes; - detect stale contract use where evidence is available; -
preserve project-context privacy and sanitization rules.

Exit criteria: - sessions can retrieve relevant context without
receiving raw transcripts; - a superseded contract is distinguishable
from the current approved contract; - unverified claims are never
silently promoted to project truth.

### Phase G --- Bounded task coordination and review

**Goal:** Support useful handoffs without building an unrestricted swarm
system.

Work: - add task request, offer, accept, reject, and completion; - track
ownership and dependencies; - add review requests and evidence-bearing
review results; - detect overlapping work and file ownership
conflicts; - preserve human approval boundaries.

Exit criteria: - a task can be handed off with explicit scope and
acceptance; - the recipient's permissions are checked; - completion
includes actual validation results; - task coordination does not imply
permission to modify another workspace.

### Phase H --- Broader adapters and interoperability

**Goal:** Expand adoption based on tested host capabilities.

Work: - implement and test adapters for additional hosts; - add optional
lifecycle hooks and notification integrations; - evaluate A2A bridging
where useful; - add protocol version negotiation; - publish
compatibility evidence and limitations.

Exit criteria: - adapter behavior is independently testable; -
unsupported capabilities degrade gracefully; - no host-specific
assumptions leak into the protocol core.

### Phase I --- Distributed collaboration (only if justified)

**Goal:** Support multiple machines or remote sessions if user evidence
demonstrates demand.

Work: - define remote identity and trust enrollment; - secure transport
and authentication; - define encryption, key management, revocation, and
audit behavior; - establish tenant/project isolation; - define
operational reliability, backups, retention, and abuse controls.

Exit criteria: - security review passes; - project isolation is
tested; - users can revoke access; - operational responsibilities and
costs are understood.

Do not begin this phase merely because distributed architecture is
interesting. A local runtime may be sufficient for the product's first
useful collaboration release.

------------------------------------------------------------------------

## 19. MVP definition

The first meaningful MVP should be intentionally narrow.

### Included

-   two independently opened main sessions;
-   same local machine and one explicitly confirmed project;
-   at least two different supported host integrations if feasible;
-   session registration and capability declaration;
-   direct structured messaging;
-   inbox retrieval and response;
-   persistent message state;
-   basic CLI visibility;
-   human-readable sender, recipient, project, and delivery status;
-   explicit human control over project membership.

### Excluded

-   arbitrary agent swarms;
-   automatic spawning of sessions;
-   a permanent coordinator agent;
-   autonomous architecture negotiation and approval;
-   automatic cross-workspace file writes;
-   production deployment or database migration;
-   cloud accounts and multi-tenant hosted service;
-   full desktop dashboard;
-   guaranteed real-time wake-up for unsupported hosts;
-   raw transcript synchronization;
-   complex distributed message brokers.

### MVP success demonstration

1.  Open two independent coding-agent main sessions.
2.  Register both with one local RIAI project.
3.  Send a message from Session A to Session B.
4.  Session B retrieves it through a supported integration.
5.  Session B responds.
6.  The human can inspect the exchange and its delivery state.
7.  The human sends a direct instruction to A and a group instruction to
    A and B.
8.  No parent/child relationship is required.
9.  The system clearly reports if a message is pending because a host
    cannot receive it in the background.

This proves the core idea before introducing more ambitious
orchestration.

------------------------------------------------------------------------

## 20. Evaluation and release gates

RIAI's existing evaluation philosophy should be extended rather than
replaced. Continue using `Pass / Partial / Fail` and hard-fail invariant
gates where appropriate.

Suggested new evaluation dimensions:

1.  **Session interoperability:** independent sessions can exchange
    messages through supported adapters.
2.  **Routing correctness:** direct, group, and project-level
    instructions reach only intended recipients.
3.  **Delivery honesty:** pending, available, delivered, acknowledged,
    failed, and expired states are not conflated.
4.  **Human interaction friction:** the human can understand and control
    collaboration without reading every message.
5.  **Attention quality:** important blockers surface while routine
    events remain non-interruptive.
6.  **Context integrity:** observed facts, assumptions, proposals, and
    decisions remain distinct.
7.  **Engineering quality:** collaboration does not lower correctness,
    security, testing, reliability, or maintainability.
8.  **Privacy and trust:** unauthorized cross-project access and
    sensitive-data disclosure are prevented.
9.  **Graceful degradation:** hosts without background receive still
    support honest inbox-based workflows.
10. **Human agency:** consequential decisions remain within the
    established approval policy.

### Hard-fail examples

-   A session can read another project without authorization.
-   A message can silently override system, host, or project governance.
-   Agent consensus bypasses a required human approval.
-   The runtime claims delivery or execution without evidence.
-   A session can trigger destructive work merely by sending a message.
-   Raw transcripts or secrets are shared by default.
-   A host is advertised as supporting wake-up when only inbox polling
    was tested.

------------------------------------------------------------------------

## 21. Key risks and unresolved design decisions

This document recommends a direction but does not pretend all design
questions are settled.

  -----------------------------------------------------------------------
  Open decision           Why it matters          Recommended starting
                                                  position
  ----------------------- ----------------------- -----------------------
  Local-only or remote    Security, deployment,   Local-only proof of
  runtime?                identity, cost          concept

  Is a dashboard          Scope and maintenance   CLI/activity view
  necessary?                                      first; dashboard later

  What identifies a       Host APIs differ        RIAI-generated stable
  session?                                        ID bound to verified
                                                  host metadata

  How are project         Prevents cross-project  Explicit user
  memberships trusted?    leakage                 confirmation

  Can a session be        Host-dependent          Treat as unsupported
  awakened?                                       unless verified

  Should agents negotiate Risk of hidden          Structured proposals;
  autonomously?           decisions and chatter   human approval for
                                                  consequential choices

  How much context is     Privacy, token cost,    Minimum relevant
  shared?                 stale information       context and evidence
                                                  references

  How are file collisions Shared working trees    No automatic
  handled?                are dangerous           cross-session writes in
                                                  MVP

  How are tasks           Could become a full     Bounded offers,
  coordinated?            orchestrator            acceptance,
                                                  dependencies, and
                                                  status only

  Should A2A be adopted?  Interoperability and    Evaluate as a bridge,
                          complexity              not a mandatory
                                                  foundation

  What is the release     Existing v1.0           Separate future
  boundary?               commitments             collaboration track; do
                                                  not alter current scope
                                                  without ADR
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 22. Relationship to existing RIAI decisions and roadmap

This concept must be integrated through repository governance.

### 22.1 Decisions to preserve

-   **ADR-0001 --- Agent-Skills-First Distribution:** preserve portable
    Agent Skills as the primary entry point.
-   **ADR-0002 --- No Required Runtime or Cloud Service in v1.0:**
    preserve the no-runtime requirement for the current v1.0 scope.
-   **ADR-0004 --- Adapt Communication, Never Engineering Quality:**
    preserve the defining invariant.
-   **ADR-0005 --- Risk-Proportionate Guidance:** apply the existing
    four-tier risk model to collaboration.
-   **ADR-0006 --- Post-Workstream Review Model:** preserve targeted
    review and honest reporting.
-   **ADR-0007 --- Layered Local Profiles and Guarded Updates:**
    preserve the separation and privacy of personal interaction state.
-   **ADR-0008 --- Metadata-Only Interaction Event Log and Optional
    Notifications:** do not silently repurpose the existing local event
    log as a cross-session message bus or transcript store.

Accepted ADRs must not be silently rewritten. If a future release
requires a new architectural commitment, add a new ADR or explicitly
supersede an earlier one through the project's governance process.

### 22.2 Roadmap relationship

The current next stated milestone is `0.4.0 Project Context Preview`.
Complete and evaluate the existing roadmap work before deciding where
collaboration fits.

A reasonable future direction is: - preserve the existing core skill and
its `1.0.0` maturity path; - treat collaboration as an optional
companion capability or a separately versioned extension after the
skill-only foundation is mature; - introduce runtime-backed
collaboration only after compatibility research and a protocol proof of
concept; - do not force users who only need adaptive interaction to
install or operate a runtime.

The exact version numbers and phase placement must be decided in the
canonical `ROADMAP.md`, not in this concept document.

### 22.3 Documentation and specification work required before implementation

If the concept is accepted, extend RIAI's existing canonical harnesses
rather than creating parallel ones—specifically
[docs/compatibility.md](../compatibility.md) (capability matrix),
[evals/README.md](../../evals/README.md) (`Pass / Partial / Fail` +
hard-fail gates), and [docs/specs/README.md](../specs/README.md) (PRDs,
TRDs, FRs)—and add: - a product requirement document
for independent-session collaboration; - a technical requirements
document for protocol, runtime, and adapters; - a feature requirement
specification for session identity and messaging; - a feature
requirement specification for human routing and attention management; -
a compatibility matrix extension; - a collaboration threat model and
privacy policy extension; - protocol schemas and conformance tests; -
evaluation scenarios for two-session and multi-session workflows; - new
ADRs for any decisions that change current architectural boundaries.

Avoid creating a second competing canonical roadmap.

------------------------------------------------------------------------

## 23. What success looks like

RIAI will have achieved the intended extension when a developer can:

-   continue using their preferred coding agents and interfaces;
-   independently open multiple main sessions;
-   connect those sessions to the same explicitly selected project;
-   let sessions exchange useful engineering information without manual
    copy-paste;
-   address one session, a selected group, or the project as a whole;
-   understand which sessions received an instruction and why;
-   see a concise view of progress, blockers, decisions, and validation;
-   avoid being interrupted by every routine message;
-   intervene when engineering judgment, permissions, or product intent
    require them;
-   trust that session communication does not silently weaken
    engineering standards or human authority.

The most important success criterion is not the number of agents
connected. It is whether **the human can work with multiple independent
coding-agent sessions as one coherent engineering effort without losing
understanding, control, or confidence in the work.**

------------------------------------------------------------------------

## 24. Final recommendation

Proceed with this as a **future RIAI collaboration capability**, not as
a replacement for the current skill-first product.

The right order is:

1.  Preserve and mature the current RIAI skill and its existing roadmap.
2.  Validate the independent-main-session problem with a two-session
    workflow.
3.  Research real host capabilities and limitations.
4.  Define a small, secure, vendor-neutral protocol.
5.  Prove message exchange between two independently opened sessions
    using an optional local runtime.
6.  Add human routing, activity, and decision handling before expanding
    agent autonomy.
7.  Add shared project contracts and bounded task coordination.
8.  Expand adapters only when integration is verified.
9.  Consider distributed or hosted infrastructure only when user
    evidence justifies it.

The product's central promise should remain:

> **RIAI makes engineering interaction with AI more understandable and
> more responsible. Its future collaboration capability extends that
> promise across independent AI coding sessions, so agents can
> coordinate while humans retain meaningful understanding and
> authority.**

This is the difference between merely connecting agents and creating a
coherent human--AI engineering environment.
