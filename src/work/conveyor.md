---
title: "Conveyor"
eyebrow: "Multi-Agent SDLC Pipeline"
status: "Technical case study"
statusType: case
stack: "Node.js · TypeScript · Claude Agent SDK"
dek: "Give it a ticket, get back a reviewed pull request. Seven specialized agents run a full software-delivery pipeline — Requirement through Deployment — against an isolated git worktree, pausing for a human at the gates that matter."
description: "A reusable, config-driven multi-agent SDLC pipeline built on the Claude Agent SDK — ticket in, reviewed PR out, with human approval gates and pluggable connectors."
date: 2026-12-09
updatedDate: 2026-12-09
thumb: /work/img/conveyor/thumb.jpg
about:
  name: "Conveyor"
---
## One hard constraint: reusable at a different company

The brief was seven specialized agents (Requirement, Architect, Coding, Testing, Code Review, Documentation, Deployment) collaborating through a ticket-to-pull-request pipeline, with a human approving the decisions that matter. The constraint that actually shaped the architecture: **it has to work at a company Conveyor has never seen**, not just the one it was built against. That rules out hard-coding Rails, RSpec, Jira, or GitHub anywhere in the engine — those are all things one company happens to use.

So the engine (`packages/core`) knows nothing about any of them. Every external touchpoint — where a ticket's text comes from, where code gets branched and PR'd, how a human is notified, where run state is durably stored — is a small interface (`TicketSource`, `VcsProvider`, `Notifier`, `RunStore`) with pluggable real implementations behind it, and a company's specifics live in one typed `WorkspaceConfig` object, not a YAML DSL.

## Watching it run

A local web UI (`npm run web`, loopback-only) connects a project, runs Project Discovery against it, and lets a ticket move through the pipeline live. The GIF below is a real run against a disposable scratch repo: adding the project, the Project Discovery brief it generated (tech stack, architecture, conventions, test command — grounded, not templated), a new ticket, and the live run with its stepper and tool-call transcript mid-flight.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">127.0.0.1:4010</span></div><img src="/work/img/conveyor/demo.gif" alt="Conveyor walkthrough — add a project, Project Discovery's brief, a new ticket, the live 7-stage run" loading="lazy"></div>
<p class="shot-cap">Workspaces home → Project Discovery's brief → new ticket → live run (Requirement done, Architecture in progress)</p>

## What was actually hard here

<div class="highlight">
<h3>Isolation by construction, not by discipline</h3>
<p>Every run gets its own git worktree and branch the moment it starts — every stage's file read/write/edit and test-run tool calls happen there, never in the company's real checkout. Nothing reaches a real branch until the Deployment Agent calls <code>open_pr</code>, itself gated by an approval gate by default. "Don't touch the real repo until a human says so" is a property of where the agents are pointed, not a rule they're trusted to follow.</p>
</div>

<div class="highlight">
<h3>One stage, one tool allowlist — no general shell, anywhere</h3>
<p>Most stages get read-only tools (<code>Read</code>/<code>Grep</code>/<code>Glob</code>); only Coding gets <code>Write</code>/<code>Edit</code>. Testing never gets a shell at all — it gets exactly one custom tool, <code>run_tests</code>, that shells out to the workspace's own configured test command and nothing else. Deployment gets zero built-in tools, only <code>open_pr</code> routed through the configured <code>VcsProvider</code>. The pipeline runs with permissions bypassed by design — safe specifically because each stage's tool list is already narrow and stage-appropriate, not despite it.</p>
</div>

<div class="highlight">
<h3>A one-off agent that runs once per project, not once per ticket</h3>
<p>Project Discovery reads a newly-connected repo and writes a grounded brief — stack, architecture, conventions, test command — once, cached from then on. Every one of the seven per-ticket stages reads from that brief instead of re-deriving the same context on every single ticket, which is both cheaper and more consistent than asking each stage to re-figure-out the codebase cold.</p>
</div>

<div class="highlight">
<h3>Exactly one route off same-origin, and only the narrow half of it</h3>
<p>The web UI is same-origin-only everywhere except one route: <code>POST /api/workspaces/:id/runs</code> allows a configurable external origin, so another local dashboard already running on the same machine can hand Conveyor a ticket directly instead of a human re-typing it. That carve-out stops there on purpose — <code>GET /api/workspaces</code> is never opened cross-origin, because it returns a GitHub-connected workspace's access token in plaintext.</p>
</div>

## Tech stack

| Layer | Detail |
|---|---|
| Core engine | TypeScript, `@anthropic-ai/claude-agent-sdk`, zod (stage I/O schemas) — zero stack-specific code |
| Agent packs | 7 stage agents + Project Discovery/Scaffold, as declarative `StageDefinition`s |
| Connectors | Local git worktree + GitHub (Octokit) for VCS; local markdown file + real GitHub Issues for tickets; console + Slack webhook for notifications |
| Web UI | Express + `ws` (WebSocket) for the live transcript/stepper, loopback-bound, no auth by design |
| CLI | `commander` — `conveyor run/approve/reject/status` |
| Run state | JSON-file `RunStore`, swappable for a real database in a hosted deployment |

*Application source is maintained privately — this page is a public technical overview.*
