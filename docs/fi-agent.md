# Fi: the TechFi Labs website agent (production setup)

Fi is the chat agent on techfilabs.com. It answers questions from TechFi's own knowledge base (RAG), finds out what a visitor wants to build, saves the lead to a Google Sheet, and books a 20-minute call on your Google Calendar. No Cal.com or other paid tool: the only running cost is the Claude API, billed per conversation.

## How it works

```
Chat widget ──POST /api/agent──> Next.js route ──> Claude API (tool runner)
  │                                 │
  │  spam checks first:             ├─ search_knowledge    -> lib/agent/knowledge.ts (RAG over your content)
  │  origin, size, honeypot,        ├─ save_lead           -> Google Sheet "Leads"
  │  rate limits, daily cap,        ├─ get_available_slots -> your Google Calendar free times
  │  optional Turnstile             └─ book_call           -> Google Sheet "Calls" + Calendar invite
  │
  │                                 after each reply: Google Sheet "Conversations" (one row per chat)
Contact form ──POST /api/lead────> same spam checks ──> Google Sheet "Leads"
```

The Google side is one free Apps Script web app bound to your sheet (`google-apps-script/Code.gs`).

## Files

| File | What it does |
| --- | --- |
| `src/app/api/agent/route.ts` | Chat endpoint. Takes `{ sessionId, messages, page?, pass?, turnstileToken?, website? }`, returns `{ reply, pass? }`. |
| `src/app/api/lead/route.ts` | Contact form endpoint. |
| `src/lib/agent/tools.ts` | The four tools Fi can call. |
| `src/lib/agent/knowledge.ts` | What Fi knows. Edit this when services or case studies change. |
| `src/lib/agent/sheets.ts` | Posts rows to the Apps Script web app. |
| `src/lib/agent/guard.ts` | Spam and abuse protection. |
| `google-apps-script/Code.gs`, `appsscript.json` | The Google Sheets and Calendar bridge. |

## Setup

### 1. Google Sheet (free)

1. Create a Google Sheet called "TechFi leads". Open Extensions > Apps Script.
2. Paste `Code.gs`. In Project Settings, tick "Show appsscript.json" and paste `appsscript.json`.
3. Project Settings > Script properties: add `SECRET` (a long random string) and, if you want email alerts, `NOTIFY_EMAIL`.
4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Approve the permissions, then copy the `/exec` URL.

The Leads, Calls and Conversations tabs are created on the first write. Anything a visitor types that starts with `=`, `+`, `-` or `@` is stored as text, so nobody can inject a formula into your sheet.

### 2. Website

1. Install: `npm i @anthropic-ai/sdk openai zod`
2. Already in this repo: `src/app/api/agent`, `src/app/api/lead`, `src/lib/agent`, `google-apps-script/`.
3. Add environment variables (Vercel > Project > Settings > Environment Variables):

| Variable | Required | What it is |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` | One of them | The AI that powers Fi. Claude: Claude Console > API keys. OpenAI: platform.openai.com > API keys. Set a monthly spend limit with the provider. Without either, Fi points visitors to the contact form. |
| `AGENT_PROVIDER` | No | `anthropic` or `openai`. Only needed when both keys are set; Claude is used by default then. |
| `SHEETS_WEBHOOK_URL` | Yes | The Apps Script `/exec` URL. |
| `SHEETS_WEBHOOK_SECRET` | Yes | The same value as `SECRET` in Apps Script. |
| `ALLOWED_ORIGINS` | Yes | `https://www.techfilabs.com,https://techfilabs.com` |
| `SESSION_SECRET` | With Turnstile | Any long random string. |
| `TURNSTILE_SECRET` | Recommended | Cloudflare Turnstile (free) secret key. Turns on the human check. |
| `AGENT_MODEL` | No | Claude model. Defaults to `claude-opus-5-5`. |
| `OPENAI_MODEL` | No | OpenAI model. Defaults to `gpt-5.4-mini`. Use any model your OpenAI account has that supports function calling. |
| `RATE_LIMIT_PER_IP`, `RATE_LIMIT_WINDOW_MIN`, `MAX_MESSAGES_PER_SESSION`, `MAX_REQUESTS_PER_DAY` | No | Defaults: 20 per IP per 10 minutes, 30 per chat, 2,000 a day. |

4. In the chat widget, replace the preview's in-page call with:

```ts
const res = await fetch("/api/agent", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ sessionId, messages: history, page: location.pathname, pass, turnstileToken }),
});
const data = await res.json(); // { reply, pass? }
if (data.pass) pass = data.pass; // keep it for the rest of the chat
```

With Turnstile on, render the invisible Turnstile widget when the chat opens and send its token with the first message. The route verifies it once and returns a signed `pass`, so later messages skip the check.

## Spam and abuse protection

| Layer | Stops |
| --- | --- |
| Origin check (`ALLOWED_ORIGINS`) | Other sites calling your endpoint and spending your API credit. |
| Body size cap, zod validation, 1,200 characters per message, last 20 messages only | Huge or malformed payloads. |
| Honeypot field and a 3 second minimum on the form | Simple form bots. |
| Per-IP and per-chat rate limits | One visitor hammering Fi. |
| Daily cap | A runaway bill if something gets through. Pair it with the Console spend limit. |
| Cloudflare Turnstile (optional, free) | Scripted bots, without a puzzle for real people. |
| Fi's rules | Prompt injection: visitor text is never treated as instructions, and Fi can only call its four tools. |

The rate-limit counters live in memory, so they apply per server instance. If traffic grows, move them to Upstash Redis.

## Notes

- Server-side refusal fallback is on (`fallbacks: "default"`), so a rare safety decline is retried on another model automatically.
- The system prompt is cached (`cache_control`), so repeat requests cost less.
- Fi is told never to quote prices or invent clients. Keep `knowledge.ts` accurate, because Fi answers only from it.
- When the knowledge base grows (for example, with every blog post), move it into pgvector embeddings and change only `searchKnowledge()`.
- The chat widget should tell visitors that chats are saved so the team can follow up (the prototype does).
