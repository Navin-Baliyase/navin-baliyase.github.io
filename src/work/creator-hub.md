---
title: "Creator Hub"
eyebrow: "AI Social Media Management"
status: "Technical case study"
statusType: case
stack: "Rails 7.1 · Sidekiq · JWT"
dek: "An AI-powered social media management platform — connect YouTube, Instagram, Twitter, LinkedIn, TikTok, and Facebook, then run everything from one dashboard: an AI content studio, a week-ahead Auto Pilot planner, and a growth playbook generator, all sitting on top of an adapter-pattern API."
description: "An AI-powered social media management platform — a content studio, week-ahead Auto Pilot planning, and a unified adapter-pattern API across six platforms."
date: 2026-08-17
updatedDate: 2026-08-18
thumb: /work/img/creator-hub/thumb.jpg
about:
  name: "Creator Hub"
---
## One adapter interface, six platforms

Every platform — YouTube, Instagram, Twitter/X, LinkedIn, TikTok, Facebook — implements the same adapter interface (connect, publish, fetch stats). Everything built on top of it — the dashboard, the Content Studio, Auto Pilot, analytics — never branches on which platform it's talking to.

## Dashboard, Content Studio, analytics

The GIF below clicks through the dashboard (5 connected platforms, 22 published posts), the AI Content Studio's Auto Pilot tab (generates a full week of posts across platforms for review and approval), and the analytics view.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">localhost:3000/dashboard</span></div><img src="/work/img/creator-hub/demo.gif" alt="Creator Hub walkthrough — dashboard, content studio, analytics" loading="lazy"></div>
<p class="shot-cap">Dashboard → Content Studio (Auto Pilot) → analytics</p>

## Five AI tools, one workspace

| Tool | Detail |
|---|---|
| Video Studio | Upload a video/image, AI writes the caption and hashtags, post to any connected platform with a live phone-preview |
| AI Creator Flow | A guided multi-step content creation flow |
| Growth Coach | A personalised playbook — 5 tactics, posting cadence, engagement tips — from platform, niche, and follower count |
| Hashtag Lab | Hashtag research and optimisation |
| Auto Pilot | Generates a 7-day content calendar, one post per platform per day, for review and one-click approval |

## A real, sanitized API response

The dashboard and Studio are themselves clients of the same JSON API — account-identifying details replaced with placeholders before publishing anything here.

```
GET /api/v1/analytics

{
  "analytics": [
    { "platform": "instagram", "stats": null,
      "error": "API error 400: OAuthException — session expired" },
    { "platform": "linkedin", "stats": { "followers": 340 }, "source": "live" },
    { "platform": "twitter",  "stats": { "followers": 890 }, "source": "live" },
    { "platform": "youtube",  "stats": { "views": 1542, "subscribers": 1204, "videos": 5 }, "source": "live" }
  ]
}
```
<p class="shot-cap">A real response, including a platform whose token had actually expired — handled per-platform, not a hypothetical error case</p>

## What was actually hard here

<div class="highlight">
<h3>One dead platform shouldn't fail the whole response</h3>
<p>Each platform's stats fetch is rescued independently and reported as a per-item <code>error</code> field rather than the whole request 500ing because one of six platforms is unreachable — visible above with Instagram's expired token.</p>
</div>

<div class="highlight">
<h3>A syntax bug that had been a hard 500 for a while</h3>
<p><code>cp.stats_synced_at&.&gt; 30.minutes.ago</code> looks like it should work, but Ruby can't parse an operator method call through <code>&.</code> without explicit parentheses. Found while exercising this project for this portfolio — the analytics endpoint was a guaranteed 500 for every request. Fixed to a plain <code>&&</code> check.</p>
</div>

<div class="highlight">
<h3>Auto Pilot has to plan a week without publishing it</h3>
<p>Generating a full week of posts across platforms and letting the user review/edit/reject each one before anything goes live means the AI-generated plan has to exist as real, editable records from the moment it's generated — not a preview string — so approval is just a status flip, not a second generation pass.</p>
</div>

<div class="highlight">
<h3>JWT auth returned via header, not body</h3>
<p>Sign-in returns the JWT in the <code>Authorization</code> response header (devise-jwt's default), not the JSON body — every client integration has to know to read it from there.</p>
</div>

## Tech stack

| Layer | Detail |
|---|---|
| Framework | Ruby on Rails 7.1 |
| Database | PostgreSQL 16 |
| Cache / jobs | Redis 7, Sidekiq 7 |
| Auth | Devise + JWT |
| AI | Content generation for captions, hashtags, growth playbooks, and Auto Pilot's week plan |

*Application source is maintained privately — this page is a public technical overview.*
