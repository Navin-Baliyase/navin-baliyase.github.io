---
title: "DB Chat"
eyebrow: "RAG / Developer Tooling"
status: "Technical case study"
statusType: case
stack: "Rails 8.1 · pgvector · Groq"
dek: "A Rails 8 app that lets you have natural-language conversations with any PostgreSQL database. Ask a question in plain English, get back a readable answer with a data table — no SQL required."
description: "A Rails app that lets you ask any PostgreSQL database questions in plain English — RAG-based schema retrieval, read-only SQL generation via Groq."
date: 2026-08-17
updatedDate: 2026-08-18
thumb: /work/img/db-chat/thumb.jpg
about:
  name: "DB Chat"
---
## Nothing unsafe — just nothing to gain

This is a single container with no external scraping — nothing about it is unsafe to run publicly. It isn't deployed simply because doing so well means either a locked-down demo database or trusting strangers with SQL generation against something real. The GIF below is the actual app, run locally, asking real questions against a real seeded schema.

## Retrieval-augmented text-to-SQL

Rather than stuffing an entire schema into every prompt, the app embeds each table's schema description and retrieves only the relevant ones per question — classic RAG, applied to SQL generation instead of documents.

| Step | Detail |
|---|---|
| 1. Question | "customers who haven't ordered in 90 days" |
| 2. Retrieve | Embed via Ollama, top-6 relevant tables via pgvector |
| 3. Generate | Groq (Llama 3.3 70B) writes the SQL |
| 4. Execute | Read-only, capped at 200 rows |
| 5. Narrate | Results sent back to Groq for a plain-English answer |

## A real conversation

Captured live from the running app — the home screen, the connection manager, then a real conversation, including the read-only safety layer correctly deflecting a destructive request.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">localhost:3000/conversations/13</span></div><img src="/work/img/db-chat/demo.gif" alt="DB Chat walkthrough — home, connections, a real conversation" loading="lazy"></div>
<p class="shot-cap">Home → connection manager → a real conversation, including the deflected "delete posts table" request</p>

## What was actually hard here

<div class="highlight">
<h3>Read-only safety isn't just a prompt instruction</h3>
<p>The LLM is told to only produce SELECT statements, but that's a suggestion, not a guarantee. A regex layer blocks INSERT/UPDATE/DELETE/DROP/CREATE/ALTER/TRUNCATE before anything reaches the target database, independent of what the model returned — and target-database queries run over a raw connection entirely separate from the app's own data.</p>
</div>

<div class="highlight">
<h3>Degrading gracefully without an index</h3>
<p>Without RAG indexing, the app falls back to the full schema in the prompt — fine on a handful of tables, worse as the schema grows. The fallback is deliberate: a new database is usable immediately, and indexing is an accuracy upgrade you reach for once questions start missing.</p>
</div>

## Tech stack

| Layer | Detail |
|---|---|
| Framework | Ruby on Rails 8.1 |
| Database | PostgreSQL + pgvector |
| LLM | Groq — llama-3.3-70b-versatile |
| Embeddings | Ollama — nomic-embed-text (768-dim), HNSW index |
| Frontend | Hotwire (Turbo Streams + Stimulus) |

*Application source is maintained privately — this page is a public technical overview.*
