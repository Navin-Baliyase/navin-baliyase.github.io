---
title: "Curovia"
eyebrow: "Multi-Tenant Healthcare SaaS"
status: "Live in production"
statusType: live
stack: "Rails 8.1 · pgvector · Hotwire"
liveUrl: "https://curovia.life"
dek: "A multi-tenant clinic management SaaS for Indian healthcare — branded per-organisation portals, 2FA-protected staff access, Razorpay + offline QR billing, an Ollama/pgvector RAG chat assistant, and a WhatsApp booking + reminder flow in English and Hindi."
description: "Multi-tenant clinic management SaaS built with Ruby on Rails — appointments, billing, AI chat, and WhatsApp booking. Live in production."
date: 2026-08-17
updatedDate: 2026-12-09
thumb: /work/img/curovia/thumb.jpg
about:
  name: "Curovia"
---
## Every patient journey, connected

Curovia serves three distinct user types across separate namespaced portals — patients booking appointments, staff (doctors, receptionists, org admins) running the clinic day-to-day, and a super-admin platform layer managing every organisation. Each organisation gets its own branded login page, plan-gated feature set, and isolated data.

The screenshots below are from a real local instance seeded with realistic clinic data. The public marketing pages are captured directly from the live production site.

## Multi-tenancy model

An Organisation has many Branches. Staff belong to an org + branch via a StaffMembership that carries its own role — so a doctor who owns their clinic can be `User.role = doctor` globally but `org_admin` at their own membership.

| Layer | Detail |
|---|---|
| Tenant | Organisation — slug-identified, plan: free / pro / enterprise |
| Location | Branch — active / inactive |
| Access | StaffMembership — doctor / receptionist / org_admin / branch_admin |
| Portals | `/patient/` · `/org/:slug/` · `/admin/` |

## The public side

Captured directly from curovia.life — no login required.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">curovia.life</span></div><img src="/work/img/curovia/live-home.png" alt="Curovia Life marketing homepage" loading="lazy"></div>
<p class="shot-cap">Marketing homepage</p>

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">curovia.life/pricing</span></div><img src="/work/img/curovia/live-pricing.png" alt="Curovia pricing page" loading="lazy"></div>
<p class="shot-cap">One straightforward plan plus an Enterprise tier, 30-day free trial</p>

## Inside the org portal

Logged in as an org admin of a demo hospital chain on the Enterprise plan. The GIF below clicks through the dashboard, calendar, billing, and analytics — real data throughout.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">/org/&lt;slug&gt;/dashboard</span></div><img src="/work/img/curovia/demo.gif" alt="Curovia walkthrough — dashboard, calendar, billing, analytics" loading="lazy"></div>
<p class="shot-cap">Dashboard → calendar → billing → analytics</p>

## What was actually hard here

<div class="highlight">
<h3>The user-role vs. membership-role bug — swept in one pass</h3>
<p>A doctor who owns their own clinic has <code>User.role = doctor</code> but <code>org_admin</code> at the membership level. Any query filtering "who is a doctor" by membership role instead of user role silently excludes them — found in one place, then found copy-pasted into 14 more. Fixed at the model layer so every caller benefits automatically.</p>
</div>

<div class="highlight">
<h3>Deferred foreign keys hide cascade bugs from the test suite</h3>
<p>PostgreSQL FK constraints are deferrable, so a missing <code>dependent:</code> option can pass the full test suite cleanly — the violation only fires at COMMIT, which a test's wrapping transaction never reaches. Found in production when an org with real bills couldn't be deleted.</p>
</div>

<div class="highlight">
<h3>Super admins can view any org, but had zero real search access</h3>
<p>Patient/doctor search was scoped to the searching staff member's own org memberships — always empty for a super admin, by design. Fixed with a special case for super admins, not a loosened permission model for everyone else.</p>
</div>

<div class="highlight">
<h3>A stale env var survived a full embeddings migration</h3>
<p>The RAG chat assistant's embeddings moved from Jina to a local Ollama model (<code>nomic-embed-text</code>) a while back, but <code>JINA_API_KEY</code> stayed in the setup docs and the stack table — an audit pass found a full-repo grep for <code>jina</code> returns zero hits in <code>app/</code>, <code>lib/</code>, or <code>config/</code>. Harmless (nothing read it), but exactly the kind of drift that makes documentation quietly wrong months after the code moved on.</p>
</div>

## Tech stack

| Layer | Detail |
|---|---|
| Framework | Ruby on Rails 8.1 |
| Database | PostgreSQL (multi-database) + pgvector |
| Frontend | Hotwire (Turbo + Stimulus), Tailwind CSS v4 |
| Auth | Devise + TOTP two-factor |
| AI / LLM | Groq Cloud + Ollama fallback, RAG via pgvector + Ollama (`nomic-embed-text`) embeddings |
| Integrations | WhatsApp (Meta Cloud API), Razorpay + offline QR payments, ABHA health ID |
| Deployment | Kamal 2 + Thruster, AWS EC2, Cloudflare |

*Application source is maintained privately — this page is a public technical overview.*
