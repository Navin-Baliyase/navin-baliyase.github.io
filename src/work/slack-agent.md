---
title: "Slack Agent"
eyebrow: "AI Communication Agent"
status: "Local prototype"
statusType: case
stack: "Rails 7.0 · ActionCable · Groq"
dek: "A Rails app that watches your Slack messages and drafts replies as you — posted under your own identity through a Slack user token, not a bot — with a dashboard Start/Stop switch as the only thing standing between idle and auto-replying to everything sent to you."
description: "Rails app that auto-drafts Slack replies as you via a user token and Groq, with a live ActionCable dashboard and a message-deletion tool. Local prototype."
date: 2026-12-09
updatedDate: 2026-12-09
thumb: /work/img/slack-agent/thumb.jpg
about:
  name: "Slack Agent"
---
## A user token, not a bot

Most "Slack AI agent" projects are bots — a separate identity you invite into channels, with its own avatar and its own paper trail. This one deliberately isn't. It authenticates with a Slack **user token**, so it reads and replies as the real person: no bot to invite, no separate identity, and no way for the person on the other end to tell it wasn't you typing.

That's the whole point — and the whole risk. There's no per-message confirmation step. The dashboard's **Start** button is the only gate between "fully idle" and "auto-replies to every channel and DM you're a member of." **Stop** is the master off-switch, not a UI nicety.

## Dashboard, running, and the live feed

The GIF below clicks through the dashboard idle with a seeded activity feed, the agent switched to its Started/active state, and the feed itself — each row showing a message and whether it was replied to, still processing, or filtered out.

<div class="frame"><div class="chrome"><span class="frame-dot a"></span><span class="frame-dot b"></span><span class="frame-dot c"></span><span class="frame-url">localhost:3000</span></div><img src="/work/img/slack-agent/demo.gif" alt="Slack Agent walkthrough — stopped, running, and the live activity feed" loading="lazy"></div>
<p class="shot-cap">Stopped (seeded feed) → Started (live toast, Stop button) → activity feed detail</p>

## How a message actually flows

```
Slack message (any channel/DM you're in)
        │
        ▼
POST /slack/events  (SlackController)
        │  verify HMAC signature
        │  filter: agent active? allowed channels? retries/edits/other bots/own messages?
        ▼
MessageLog created + broadcast to dashboard (ActivityChannel)
        │
        ▼
SlackReplyJob (ActiveJob, async)
        │  fetch thread context ──► Slack Web API (user token)
        │  draft a reply        ──► Groq (ChatResponder)
        ▼
Reply posted to the thread, as you + MessageLog updated + broadcast
```

## What was actually hard here

<div class="highlight">
<h3>A live API call inside the webhook request was silently dropping messages</h3>
<p><code>SlackController</code> used to resolve the agent's own Slack user ID with a blocking API call on every incoming event, for the self-message filter — inside the webhook handler, which Slack expects to ack within ~3 seconds. Slower than that, and Slack retries; this app's own retry-handling silently drops every retry it receives to avoid double-processing. The two together meant a slow self-ID lookup could make a real message vanish with no error anywhere. Fixed by pre-warming <code>SlackMessenger.self_user_id</code> once at boot, so the webhook path never blocks on it — and by logging exactly why every filtered event was skipped.</p>
</div>

<div class="highlight">
<h3>Socket Mode can turn itself on without you choosing to</h3>
<p>Generating an App-Level Token anywhere in the Slack app console — including just poking around Socket Mode — can silently enable it. With Socket Mode on, the Event Subscriptions page still shows the Request URL as <strong>"Verified,"</strong> but Slack actually delivers every real event over a WebSocket instead. The webhook receives nothing, with no error surfaced to explain why.</p>
</div>

<div class="highlight">
<h3>Two Slack console sections, same label, wrong one picked silently</h3>
<p>Scopes for a user-token app go under <strong>User Token Scopes</strong>, a separate section from <strong>Bot Token Scopes</strong> directly above it. Event subscriptions have the same trap: <strong>"Subscribe to events on behalf of users"</strong> vs. <strong>"Subscribe to bot events"</strong> right above it. Pick the bot-labeled option either time and nothing errors — events just never arrive, with no indication of which of a dozen setup steps was the one that was wrong.</p>
</div>

<div class="highlight">
<h3>Deleting your own messages is itself a destructive, rate-limited job</h3>
<p>The dashboard's "Clear Your Messages" tool deletes every message <em>you've</em> sent in a channel or DM, on Slack itself — not just locally. <code>chat.delete</code> with a user token can only ever remove your own messages (Slack's own design), but deleting a thread's parent message takes the whole thread with it, including other people's replies. It runs as a background job that backs off against Slack's own rate limits rather than failing partway through a large conversation — and there's no undo once it runs.</p>
</div>

## Honest status

This is a working local prototype, not a finished product. Verified end-to-end: webhook signature checking, the URL-verification handshake, the dashboard, and a 36-test Minitest suite (fakes stand in for the Slack and Groq APIs, so the suite never makes a real network call). The webhook has processed real live Slack traffic — CI/alert bots, a colleague's DM, self-DMs — and correctly filtered all of it. **What's still unverified**: a real qualifying message, from someone else, in an allowed channel, with the agent active, actually completing the full reply-and-post cycle. Every real event so far was either correctly filtered or arrived while the agent was stopped.

## Tech stack

| Layer | Detail |
|---|---|
| Framework | Ruby on Rails 7.0 (Ruby 3.3), Puma |
| Database | SQLite |
| Live feed | ActionCable |
| Jobs | ActiveJob, `:async` in-process adapter |
| Slack | slack-ruby-client (Web API), HMAC webhook verification |
| LLM | ruby-openai → Groq's OpenAI-compatible endpoint (swappable to Ollama or OpenAI via env vars) |

*Application source is maintained privately — this page is a public technical overview.*
