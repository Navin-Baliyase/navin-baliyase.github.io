---
title: "FII Accumulation Tracker"
eyebrow: "Fintech / Data Pipeline"
status: "Technical case study"
statusType: case
stack: "Rails 7.2 · Sidekiq · Pundit"
dek: "A Rails 7.2 app that tracks Foreign Institutional Investor accumulation patterns in Indian stocks, scores them against shareholding trends and fundamentals, and surfaces high-conviction candidates for research."
description: "A scheduled scrape-score-rank pipeline tracking institutional-investor accumulation in Indian equities, built with Ruby on Rails and Sidekiq."
date: 2026-08-17
updatedDate: 2026-08-18
thumb: /work/img/fii-tracker/thumb.jpg
about:
  name: "FII Accumulation Tracker"
---
## The data source is the reason

The pipeline scrapes a real third-party site (Screener.in) on a schedule — fine for personal use, not something to run continuously behind a public URL. The screenshots below are the real app, seeded with 20 NSE stocks and five years of real historical shareholding and price data.

## A composite score, computed daily

| Signal | Detail |
|---|---|
| +20 / +30 / +50 | FII holding increased 1 / 2 / 3+ consecutive quarters |
| +20 | Revenue growth > 15% YoY |
| +20 | Net profit growth > 15% YoY |
| +10 | ROCE > 20% |
| −20 | Debt/equity > 1.0 |

## Real data, real scores

The GIF below clicks through the dashboard, the stock list, and the multi-factor screener.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">localhost:3000/dashboard</span></div><img src="/work/img/fii-tracker/demo.gif" alt="FII Tracker walkthrough — dashboard, stock list, screener" loading="lazy"></div>
<p class="shot-cap">Dashboard (top FII-accumulation stocks) → stock list → multi-factor screener</p>

## What was actually hard here

<div class="highlight">
<h3>A stale-date join that silently zeroed every score</h3>
<p>The dashboard's ranking query joined scores on <code>score_date = Date.today</code> — correct in production, but seeded/backfilled data (dated whenever it was created) fails that join silently, and <code>COALESCE</code> quietly falls back to 0. No error, just a dashboard that looks broken. The fix was running the actual scoring job against the real historical data, exactly what production does daily.</p>
</div>

<div class="highlight">
<h3>Scheduled jobs, isolated by queue</h3>
<p>Daily price sync, weekly shareholding/financials sync, and daily scoring each run on their own schedule — sequenced so scoring always runs after the data it depends on has synced.</p>
</div>

## Tech stack

| Layer | Detail |
|---|---|
| Framework | Ruby on Rails 7.2 |
| Database | PostgreSQL |
| Background jobs | Sidekiq + Redis |
| Authorization | Pundit |
| Data sourcing | HTTParty + Nokogiri (Screener.in), NSE price feed |

*Application source is maintained privately — this page is a public technical overview.*
