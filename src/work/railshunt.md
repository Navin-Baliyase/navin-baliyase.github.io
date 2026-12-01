---
title: "RailShunt"
eyebrow: "AI Job-Matching Platform"
status: "Technical case study"
statusType: case
stack: "Rails 7.2 · pgvector · OpenAI"
dek: "A Rails 7.2 job-matching platform that scrapes postings from real job boards on a schedule, scores each one against a resume across five weighted dimensions, and tracks applications through a full pipeline."
description: "Job-matching platform scoring scraped postings against a resume across five weighted dimensions, with pgvector embeddings and a full application pipeline."
date: 2026-08-17
updatedDate: 2026-08-18
thumb: /work/img/railshunt/thumb.jpg
about:
  name: "RailShunt"
---
## The scraper is the reason

The scraper fans out across several real job boards on a Sidekiq-Cron schedule — great for a personal tool, not something to leave running unattended on a public demo. Every screenshot below is the real app, run locally against 190 actually-scraped postings and real computed match scores.

## Five-dimension weighted scoring

Every job gets scored against the user's profile, not just keyword-matched.

| Dimension | Detail |
|---|---|
| Semantic — 30% | Cosine similarity between resume and job-description embeddings (pgvector) |
| Skills — 30% | Case-insensitive overlap against required + nice-to-have skills |
| Experience — 15% | Years of experience vs. seniority inferred from the title |
| Salary — 15% | Preferred range vs. posted range overlap |
| Location — 10% | Remote preference vs. posting's remote flag and location |

## Real scraped jobs, real scores

The GIF below clicks through the dashboard, the applications Kanban pipeline, and the analytics view — all real scraped data.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">localhost:3000/dashboard</span></div><img src="/work/img/railshunt/demo.gif" alt="RailShunt walkthrough — dashboard, applications, analytics" loading="lazy"></div>
<p class="shot-cap">Dashboard → applications pipeline (saved → applied → phone screen → interview → offer) → analytics</p>

## What was actually hard here

<div class="highlight">
<h3>Upsert, not create, for match scores</h3>
<p>Every resume update re-scores against every job — without an upsert on <code>[user_id, job_posting_id]</code>, that's an unbounded pile of stale duplicate rows instead of one row per pair that stays current.</p>
</div>

<div class="highlight">
<h3>Pluggable scrapers, resolved by string</h3>
<p>Each job source stores its scraper class as a string constant, resolved at runtime. Adding a new job board is a new scraper class plus a new row — no changes to the fan-out job itself.</p>
</div>

<div class="highlight">
<h3>Separate queues for separate failure domains</h3>
<p>Scraping, embeddings, and scoring run on distinct Sidekiq queues with independent concurrency limits — a slow scraper can't starve the scoring pipeline of workers.</p>
</div>

## Tech stack

| Layer | Detail |
|---|---|
| Framework | Ruby on Rails 7.2 |
| Database | PostgreSQL + pgvector |
| Embeddings | OpenAI — resume + job-description embeddings, cover letters |
| Background jobs | Sidekiq + Sidekiq-Cron |
| Frontend | Hotwire, ActionCable for live activity events |

*Application source is maintained privately — this page is a public technical overview.*
