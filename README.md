# dotnapps-site

Marketing site for **Dotnapps** — a product & engineering studio that also runs
its own product line, **Business OS**.

*Unlock your digital potential with us.*

## What's here

A single self-contained page: [`index.html`](index.html). No build step, no
dependencies — open it in a browser or serve the folder statically.

- Monochrome design system (black / white / greys, one blue for focus & links)
- Space Grotesk type, light + dark themes with a manual toggle
- Sections: hero (orbit motif), tech stack, selected work, Business OS,
  24 services across 5 practices, industries, process timeline, engagement
  models, studio-vs-freelancer-vs-hire comparison, category-tabbed FAQ,
  careers, and a project brief form (composes a `mailto:`)
- Scroll-reveal and hover motion throughout; everything respects
  `prefers-reduced-motion`
- Responsive from ~320px up

## Founder portfolio (`/founder`)

A separate, self-contained personal portfolio for the Dotnapps founder, in
[`founder/`](founder/). It does not touch the company site and is indexable
(canonical URL, `ProfilePage` JSON-LD and a `sitemap.xml` entry); it is not linked from
the company site's navigation yet.

- `founder/index.html`, `styles.css`, `script.js`; GSAP and DM Sans are
  self-hosted in `founder/vendor` and `founder/fonts` (no CDN, no build step).
- One page with views (About, Dotnapps, Business OS, Edlanx, Work, Services, Journey, Writing, Contact) opened
  from a glass dock (icon grid on phones). Routing is hash-based, so the browser
  back button and deep links like `/founder#bos` work.
- Motion: word-stagger hero intro, soft blur-fade page transition, skill-pill burst from the
  stack icon, avatar speech bubble, macOS-style dock magnification, typed About copy,
  scroll reveals, counters, marquee, custom cursor, light/dark theme. All of it respects
  `prefers-reduced-motion`.
- **Change the name, email and social links in the `CONFIG` object at the top of
  `founder/script.js`.** The copy is written from the founder's LinkedIn profile; edit it in
  `founder/index.html` (the typed About text is the `<template id="about-template">`).
- The hero portrait is `founder/assets/avatar.webp` (640×640). Replace that file to change it.
- **Icons come in three kinds** (`kind` in `APPS`, `founder/script.js`): `co` companies (large brand tiles),
  `pg` pages on this site (small light tiles) and `ln` links out (small round buttons). Add an app by adding
  one line with its kind; the dock and the phone grid group themselves.
- **Products page** (`data-panel="products"` in `founder/index.html`) lists one `<li class="product">` card per product.
  Business OS is first; its detail page (`data-panel="bos"`) opens from the card and is not on the dock.
  To add a product, copy that `<li>` and give it its own detail panel if it needs one.
- **Social links** (LinkedIn, Instagram, Reddit) live in `CONFIG` in `founder/script.js`; they appear as round
  icons on the dock and phone grid and as buttons on About. Email uses `CONFIG.email`.
- **Contact form** posts to the company site's `/api/lead` as a `contact` lead from page `/founder`, so it
  lands in the admin's Leads tab (and the CRM webhook if enabled) like the other forms. It does not email
  anyone; if the lead system is unavailable or the form is paused it opens an email to the founder instead.
  The optional "I'm reaching out as" chip is added to the message as a `[Topic]` prefix.
- **Book a call:** set `bookingUrl` in `founder/script.js` (a Cal.com, Calendly or Google Calendar link).
  While it is empty the buttons stay hidden.
- **Writing page:** add posts to `CONFIG.posts` in `founder/script.js` (title, optional quote and excerpt, url).
- **Share image:** `founder/assets/og.png` (1200×630) is used for link previews on LinkedIn, WhatsApp and X.
- **Journey page:** the timeline is plain HTML in `founder/index.html` (`data-panel="journey"`).
- Preview: `python3 -m http.server 8080`, then open `http://localhost:8080/founder/` (the contact form needs
  `npx vercel dev` to reach `/api/lead`; without it the form falls back to email).

## Chat assistant

A floating chat widget on every page: an AI assistant (BLOOP) first, with a
live human handoff ("Talk to a human"). **Live chats appear in the Chats tab
of the admin dashboard (`/admin`)**; there is no email. Replies show up in the
visitor's chat box.

- `chat.js` / `chat.css`: the widget (follows the light/dark theme). The bot is
  **BLOOP**; its face is drawn in `chat.js` (`face()`) from the same shapes as
  `bloop.svg`. It has 15 expressions (idle, happy, excited, wink, love, cool,
  thinking, typing, help, success, error, alert, online, processing, offline) and
  reacts to the chat: typing while it waits, thinking after 4s, love for thanks,
  error/alert when something fails, asleep when the visitor's connection drops.
  The launcher is just BLOOP, built like the round menu button on phones: an outlined
  circle with a solid disc and the face in the opposite colour (white on black on the
  light site, black on white on the dark one); the chat box uses the site's own colours.
  A visitor gets two small pop-ups, once each (30 days): "Hi there!" a couple of seconds
  after the page loads (it does not wait for the cookie pill), then "Need any help?" about
  a minute later, with a button to reach the team. The second is skipped if they have
  already opened the chat. Each comes with a soft chime and a little wobble of the BLOOP
  button. Browsers only allow sound after a tap or key press, so if the visitor has not
  tapped yet the message shows quietly and its chime plays on their first tap while it is
  still on screen (not when they tap the message itself). A visitor who saw "Hi there!" in an earlier
  visit gets no help message out of the blue. To see both again while testing, add
  `?bloop=reset` to any page address (e.g. `https://www.dotnapps.com/?bloop=reset`). On phones
  the chat is a compact card, with a button in the header to make it full screen.
  The keyboard never opens by itself; when it is open the suggestions and footer step aside.
- `api/chat.js`: AI replies (`POST /api/chat`). Tries Groq (`GROQ_MODEL`, then
  `GROQ_FALLBACK_MODEL`), then Gemini (`GEMINI_MODEL`); skips any provider
  whose key isn't set.
- `api/_knowledge.js`: everything BLOOP knows. **This is how you train it**: edit the text,
  push, and it is live in about 2 minutes. `CORE` (the rules, who Dotnapps is, how to reach
  the team) goes with every question; `SECTIONS` are topics (one service, pricing, process,
  terms...) and only the few that match the visitor's question are added, so each request
  stays small on the free AI tier. To add a topic, add an entry with the words a visitor
  might use (`keys`) and a short `text`. Do not put price amounts in until they are
  confirmed: the rules tell BLOOP never to quote one.
- `api/live.js`: visitor side of human chat (start, send, end, poll). Name and
  email are optional.
- `api/chats.js` + the **Chats** tab in `admin.html`: the team side. It reuses
  the admin login (`ADMIN_PASSWORD`), so there is no extra password. Reply, end
  or delete chats, and see the AI transcript. While the dashboard is open it
  polls every few seconds, shows a badge and a toast for new messages, and tells
  the widget that someone is online.
- `api/_chatlib.js`: shared chat helpers (Upstash Redis over REST, limits).
  `api/_lib.js` stays the admin's own helper file.

Chats are stored in the same Upstash Redis database the admin uses (keys
`dn:c:*`, `dn:m:*`, `dn:idx`, `dn:agent:seen`) and deleted 3 days after the last
message. Without Redis, "Talk to a human" shows an email fallback instead.

Environment variables (Vercel -> Settings -> Environment Variables), then redeploy:

| Variable | Purpose |
|---|---|
| `GROQ_API_KEY` / `GEMINI_API_KEY` | AI replies (set at least one). Keys: console.groq.com, aistudio.google.com |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_*`) | Already needed by the admin; live chat reuses them |
| `ADMIN_PASSWORD` | Already needed by the admin; signs you in to the Chats tab |
| `GROQ_MODEL`, `GROQ_FALLBACK_MODEL`, `GEMINI_MODEL` | Optional model overrides |

Rate limits on the chat endpoints are in-memory, so best-effort only. Test
locally with `npx vercel dev` (the plain `http.server` preview has no `/api`).

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

Live at **https://www.dotnapps.com** (Vercel, auto-deploys on push to `main`).
`dotnapps.com` 308-redirects to `www`. Config in [`vercel.json`](vercel.json);
no build step. `robots.txt` / `sitemap.xml` / `og.png` / `favicon.svg` are
served from the repo root.

Any static host works too — it's a single `index.html`.

## Admin (`/admin`)

A private admin for leads, hero taglines, page copy and settings. It runs on Vercel serverless functions in `api/`.

**To switch it on** (Vercel → Project → Settings → Environment Variables, then redeploy):

1. `ADMIN_PASSWORD` — the password you type at `/admin`. Changing it signs everyone out. (Optional: `ADMIN_SECRET`, any long random string, to sign sessions.)
2. A Redis store — add **Upstash for Redis** from the Vercel Marketplace. It sets `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (Vercel KV's `KV_REST_API_URL` / `KV_REST_API_TOKEN` also work).

Until both are set, `/admin` shows a setup checklist and the site behaves as before (forms open an email).

**What it does**

- **Leads** — every form on the site posts to `/api/lead` and is saved. Status, notes, search, CSV export.
- **CRM** — Settings → CRM integration forwards each new lead to a webhook (JSON or form fields, optional auth header). The secret is stored server-side only. Webhook URLs must be `https` and not point at private addresses.
  - **Dotnapps CRM (workspace.dotnapps.com):** use the *Quick setup* box — enter the workspace slug and the secret from the CRM's `INBOUND_LEAD_KEYS`. It fills in `https://workspace.dotnapps.com/api/inbound/leads?org=<slug>` and an `Authorization: Bearer …` header. New leads arrive as `WEBSITE` leads with the message as a note; repeat emails add a note instead of a duplicate; careers applications are not sent (you can choose which forms go). Needs the matching endpoint deployed in `apps/crm` (see its `docs/OPERATIONS.md`).
- **Hero / Content / Settings** — taglines, Services and Products copy, social links, contact email and a site notice. Saved to the store and read by the site from `/api/config` (changes show within about 15 seconds).

**Local testing without a real store:** `DN_STORE=memory ADMIN_PASSWORD=test vercel dev` keeps data in memory only.
