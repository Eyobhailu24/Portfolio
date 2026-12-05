# Eyob Hailu — Portfolio

Next.js portfolio with a sky-blue light/dark theme and a floating AI assistant.

Runs on Next.js 16.5 and React 19.3 (Node.js 20.9 or newer). Native section-link
scrolling and a shared IntersectionObserver drive one-time opacity/transform
reveals. CSS technology strips pause offscreen, in hidden tabs, on hover/focus,
and through their pause controls; reduced motion shows wrapping static lists.
A skippable 1.35-second EH introduction runs once per session, bypasses deep
links and reduced motion, and falls back to visible content without JavaScript.
No scroll interception or continuously running JavaScript animation loop is used.

## Local development

```sh
npm install
cp .env.example .env.local
# Fill XKIRO_API_KEY in .env.local.
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local`; use `npm.cmd` if PowerShell blocks npm's script shim. Preserve an existing `.env.local` rather than overwriting it. Open http://localhost:3000.

## Content

Edit `lib/content.ts` for profile, education, skills, and experience; edit `lib/projects.ts` for the project collection, links, and detailed case studies. Exact ISO start dates and a null end date support ongoing roles. All project pages are generated at build time under `/projects/[slug]`; `/projects` is a complete index that also works without JavaScript. The home gallery filters categories and progressively displays six projects at a time. `lib/chat-knowledge.ts` derives the assistant's records from that same data. No live LinkedIn scraping or automatic sync is performed. Current entries come from the existing portfolio; a LinkedIn profile export or pasted details are needed to add missing qualifications, dates, projects, and achievements accurately.

## Certificates

`lib/certificates.ts` records the uploaded credentials and original PDF paths. The
Certificates section shows an illuminated evidence board on desktop and a readable
grid on phones. Both layouts offer search, Skills/Work filters, document previews,
original PDFs, and downloads. The board supports pointer and keyboard card movement,
pan, zoom, fit/reset, and a lamp switch. Blue strings join the e-SHE course series.

Compressed WebP thumbnails and larger inspection previews live in
`public/certificates/`; original documents remain in `public/skill certificate/`
and `public/work certificate/`. PDFs load only when a visitor opens an original or
selects Read full PDF. Board code loads near the section; the document viewer loads
on selection. Dragging updates transforms and connected SVG lines at most once per
animation frame, with no idle loop. Reduced motion disables entrance animations.
Without JavaScript, all credentials remain visible as a grid with original links.

The AWS document is course completion, and the work document is a recommendation
letter. Issuer names and work dates in the certificate records follow the documents;
the recommendation's ambiguous numeric issue date is preserved as printed.

## Assistant

The browser sends recent conversation turns to `/api/chat`. Lightweight keyword retrieval selects up to six relevant records, including context from prior visitor questions for follow-ups. The server calls xKiro Chat Completions and returns a plain-text answer with related portfolio section links. There is no vector database or embedding service. The assistant is instructed to acknowledge missing facts; model answers can still be inaccurate.

Required server-only environment variables:

| Variable | Value |
| --- | --- |
| `XKIRO_API_KEY` | Your private xKiro key |
| `XKIRO_BASE_URL` | `https://api.xkiro.com/v1` |
| `XKIRO_MODEL` | `qwen/qwen3.7-flash:free` (configurable supported model) |

`.env.local` is ignored by Git. Never prefix the key with `NEXT_PUBLIC_`. Rotate any key previously pasted into a chat. Set these same variables in your deployment's server environment; `.env.local` is not deployed through Git. A Node.js deployment is required; static export cannot run the chat endpoint.

Conversations exist in browser memory until cleared or reloaded. This application does not write them to a database or application logs. Recent questions, replies, and retrieved public records are sent to xKiro and its downstream model provider; their retention policies apply separately.

The endpoint validates role order and message sizes, caps the request body at 16 KB, limits context to nine messages, and times out upstream calls after 30 seconds. Responses render as text, and section links use an allowlist. Provider credentials and raw provider errors are never returned to visitors.

Rate limiting is a per-process backstop: eight requests per client per minute and thirty total. On Vercel it uses the platform-controlled client IP header; other hosts share one bucket. Limits reset on restart and are not shared between serverless instances. Before a public multi-instance deployment, configure a shared rate limiter or platform firewall limits plus provider spending limits. Same-origin checks reduce cross-site browser use but are not authentication.

## Checks

```sh
npm test
npm run lint
npm run build
```

Tests cover retrieval, follow-ups, request history validation, and rate limits. Verify both themes at desktop/mobile sizes and check keyboard navigation, retry, clear, and unknown-information answers when changing the assistant. The app downloads Geist fonts during production builds, so the build needs network access.
