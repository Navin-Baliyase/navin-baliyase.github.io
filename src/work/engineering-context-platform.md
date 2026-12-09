---
title: "Engineering Context Intelligence Platform"
eyebrow: "AI-Native Dev Tooling"
status: "Technical case study"
statusType: case
stack: "Rails 8.1 · pgvector · Next.js"
dek: "An AI-native platform that connects engineering data — GitHub, Jira, CI/CD, incidents, AI coding sessions — into a unified Context Graph, exposed to AI agents and developers through a traversal API, a graph visualizer, and real semantic search."
description: "A Rails 8 API + Next.js dashboard that models engineering data as a Context Graph — commits, PRs, builds, deployments, incidents — with pgvector semantic search over local Ollama embeddings."
date: 2026-12-09
updatedDate: 2026-12-09
thumb: /work/img/engineering-context-platform/thumb.jpg
about:
  name: "Engineering Context Intelligence Platform"
---
## Engineering data as a graph, not a dashboard

Most engineering-data tools answer one question each: which PRs touched this file, which deployment caused this incident, which commit closed this ticket. This platform treats all of it as one graph instead — organizations, projects, repositories, builds, deployments, incidents, commits, and pull requests as nodes, with real edges between them (a deployment includes these commits, this incident followed that deployment) — so the same traversal API answers any question shaped like "what's connected to this," not just the one query a dashboard's author anticipated.

Not every entity gets the same treatment underneath, deliberately. `Build` and `Deployment` are first-class ActiveRecord models with their own table, validations, and RBAC-gated endpoints, because they're queried and filtered on their own fields outside the graph (status dashboards, "list failing deployments for this project"). Commits and pull requests only ever matter as nodes other things point at or from, so they're written straight to `GraphNode` with a JSONB `metadata` column and no backing table — a dedicated table would be pure overhead for an access pattern that's only ever graph traversal.

## Dashboard, Context Graph, semantic search

Signed up fresh and seeded an org/project/repository with commits, PRs, a build, and a deployment via `rails runner` — this project has no seed task, and real GitHub/Jira/PagerDuty ingestion needs OAuth credentials this demo doesn't have, so the graph below is a small but real, non-mocked dataset rather than live-ingested history. The semantic search query, by contrast, runs against the same locally-installed Ollama model the production ingestion path uses — real embeddings, not a keyword match dressed up as one.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">localhost:3001/graph</span></div><img src="/work/img/engineering-context-platform/demo.gif" alt="Engineering Context Platform walkthrough — dashboard, context graph, semantic search" loading="lazy"></div>
<p class="shot-cap">Dashboard after signup → Cytoscape.js Context Graph (click a node for details) → semantic search for "payment charge reliability issue," correctly ranking the commit that fixed exactly that above everything else</p>

## What was actually hard here

<div class="highlight">
<h3>Some graph entities have no normalized table, on purpose</h3>
<p>Commits and pull requests are first-class node types in the graph but have no <code>commits</code>/<code>pull_requests</code> table at all — written directly as <code>GraphNode</code> rows by the GitHub event processor. The test for which entities earn a real table: does anything need to query, filter, or join on this entity's own fields <em>outside</em> a graph traversal? Builds and deployments do (status dashboards, RBAC-gated CRUD); a commit, here, only ever matters as something else points at.</p>
</div>

<div class="highlight">
<h3>Semantic search shipped on a paid API, then got replaced for free</h3>
<p>Phase 7 shipped first against Voyage AI's embeddings API — a deliberate choice at the time, verified against Voyage's own current docs rather than assumed from training data, with graceful degradation if no API key was set. Once it was working, the obvious follow-up question — "is there a free alternative?" — turned up a local Ollama install already running `nomic-embed-text`, a real embedding model, not the deterministic bag-of-words fallback originally used in Voyage's absence. The embeddings client was swapped outright (512 → 768 dimensions; vectors from the two models aren't comparable, so there's no migration, just a clean cutover) rather than kept as a second maintained backend nobody would use.</p>
</div>

<div class="highlight">
<h3>Nomic's embedding model silently penalizes a missed prefix</h3>
<p><code>nomic-embed-text</code> requires a task-instruction prefix baked into the input string itself — <code>search_document: </code> for indexed content, <code>search_query: </code> for the user's query — Ollama's equivalent of Voyage's <code>input_type</code> parameter, but as a string prefix instead of an API field. Getting it backwards or dropping it doesn't error; it just silently degrades ranking quality. Encoded as a lookup table at the one place embeddings get built, rather than left for every call site to remember correctly.</p>
</div>

<div class="highlight">
<h3>A browser talking straight to the Rails API, not through a proxy</h3>
<p>The Next.js dashboard calls the Rails API directly from the browser (CORS-enabled) rather than proxying through the frontend's own backend — the more defensible shape long-term keeps a bearer token out of client JS entirely via a server-side proxy, but Rails' own API-mode CORS scaffold was already sitting there commented out, anticipating exactly this shape. The token lives in <code>localStorage</code> and every dashboard page is a Client Component, since there's no server-side session for a Server Component to read instead.</p>
</div>

## Tech stack

| Layer | Detail |
|---|---|
| API | Ruby on Rails 8.1 (API-only) |
| Database | PostgreSQL 16 + pgvector (UUID keys, JSONB, GIN + HNSW indexes) |
| Background jobs | Redis 7 + Sidekiq — async, webhook-driven graph updates |
| Authorization | Pundit + a hand-rolled row-level multi-tenancy concern |
| Embeddings | Local Ollama (`nomic-embed-text`, 768-dim) |
| Dashboard | Next.js (App Router) + TypeScript + Tailwind + Cytoscape.js |
| Local dev | Docker Compose only — no hosted deploy target yet |

*Application source is maintained privately — this page is a public technical overview.*
