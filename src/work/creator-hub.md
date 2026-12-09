---
title: "Creolane (formerly Creator Hub)"
eyebrow: "AI Creator Monetization Platform"
status: "Live in production"
statusType: live
stack: "Rails 7.1 · Solid Queue · Devise"
liveUrl: "https://creator.curovia.life"
dek: "An AI-powered platform for content creators — connect YouTube, Instagram, Twitter, LinkedIn, TikTok, and Facebook, generate and schedule content with AI, then monetize with a shoppable storefront, a shareable media kit, and brand-deal tracking, all from one dashboard."
description: "Creator monetization platform built with Ruby on Rails — AI content studio, affiliate storefront, media kit, brand deals, and a unified adapter-pattern API across six platforms. Live in production."
date: 2026-08-17
updatedDate: 2026-12-09
thumb: /work/img/creator-hub/thumb.jpg
about:
  name: "Creolane"
---
## From scheduler to monetization platform

What started as an AI social media scheduler ("Creator Hub") has grown into **Creolane** — "Connect once. Post everywhere. Get paid." The adapter-pattern integration layer and AI Content Studio are the same engine underneath, but the product now spans the full creator-income loop: plan and publish content, then turn an audience into a shoppable storefront, a pitch-ready media kit, and tracked brand deals.

## One adapter interface, six platforms

Every platform — YouTube, Instagram, Twitter/X, LinkedIn, TikTok, Facebook — implements the same adapter interface (connect, publish, fetch stats). Everything built on top of it — the dashboard, the Content Studio, monetization tools, analytics — never branches on which platform it's talking to.

## The public side

Captured directly from creator.curovia.life — no login required.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">creator.curovia.life</span></div><img src="/work/img/creator-hub/live-home.png" alt="Creolane marketing homepage" loading="lazy"></div>
<p class="shot-cap">"Connect once. Post everywhere. Get paid." — free while the product is in build</p>

## Dashboard, Content Studio, storefront, analytics

Logged in as a demo creator with 5 platforms connected and real published posts. The GIF below clicks through the dashboard, the Content Studio's AI video tool with a live mobile preview, the affiliate-links storefront, and the best-time-to-post analytics.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">creator.curovia.life/dashboard</span></div><img src="/work/img/creator-hub/demo.gif" alt="Creolane walkthrough — dashboard, content studio, affiliate storefront, analytics" loading="lazy"></div>
<p class="shot-cap">Dashboard → Content Studio → affiliate storefront → analytics</p>

## Beyond scheduling: the monetization layer

| Tool | Detail |
|---|---|
| Content Studio | Upload a video/image, AI writes the caption and hashtags, post to any connected platform with a live phone-preview |
| Affiliate Links | A public shoppable storefront (`/u/:handle`) of trackable affiliate links, creator-published and clearly labeled as such |
| Media Kit | A shareable one-pager for brand pitches — reach, engagement, platform breakdown |
| Brand Deals | Tracks sponsorship/brand-deal status and deliverables per deal |
| Workspaces | Multi-user workspaces, so a creator can bring in a manager or editor |
| Growth Coach / Hashtag Lab | A personalised growth playbook and hashtag research, from platform, niche, and follower count |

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
<h3>A storefront's content isn't the platform's claim</h3>
<p>Affiliate Links and Media Kit pages are public and creator-published — the kind of page a crawler or an AI assistant might read and attribute to Creolane itself. <code>llms.txt</code> and the page copy explicitly flag that <code>/u/:handle</code> content is the creator's own, not a Creolane claim.</p>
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
| Cache / jobs | Redis 7, Solid Queue (migrated off Sidekiq) |
| Auth | Devise + JWT, Google OAuth |
| AI | Content generation for captions, hashtags, growth playbooks, and the Content Studio's video tool |

*Application source is maintained privately — this page is a public technical overview.*
