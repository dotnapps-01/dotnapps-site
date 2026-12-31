# dotnapps-site

Marketing site for **Dotnapps** — a product & engineering studio that also runs
its own product line, **Orkha**.

*Unlock your digital potential with us.*

## What's here

Seven pages: `index.html`, `products.html` (every product, then Orkha in detail), `services.html`, `work.html` (industries), `about.html`, `careers.html` and `contact.html`, plus `founder/`
(the founder's own page) and `admin.html`. The seven pages are **built from `web/`**, a small React app. Do not edit them or
`web-assets/` by hand: change `web/`, then run `cd web && npm install && npm run build`. That writes all of them, and they are
committed, so the deploy still has no build step.

- `web/src/sections/` one folder per section of the home page; the header and footer in there are used on every page
- `web/src/pages/` the other pages, and `pages.json`, which holds every app, service and industry
- `web/src/orkha/` the small working copy of Orkha on the home and Products pages, drawn like the real staff app (Home as a member of staff sees it, never the owner's). Icons: Iconoir (MIT). Fonts: Geist, Geist Mono, and Manrope for the header (OFL, licences in `fonts/`). Test its rules with `node web/src/orkha/state.test.js`
- `web/src/products.jsx` two lists: `products` (our own SaaS products) and `builds` (what we make for clients). The menu, footer, home page and Products page all read it: add a product there, and its longer text
  under `ready` in `pages.json` with the same id. Only list what we really sell
- The Real Estate, Online Store and Booking screens on the home page are drawn examples (`hero-and-product-preview/screens.jsx`), marked as such
- `web/*.html` the title and description of each page
- `web/src/lib.jsx` has `PHONE`: the number behind every Call button. While it is empty there is no Call button.
- `web/src/products.jsx` lists every product. Fill in `site` with an app's own address and its button on /products opens it.
- `web/src/demos/` has the small working copies of Insola, Skanor and Klip; `Demo.jsx` is the window they share, `web/src/orkha/` is Orkha's.
- `web/src/forms.jsx` all the forms: one question at a time (on Contact, on Careers and in the pop-up). The picked answers are sent under the message text, so the API, the admin and the CRM need no new fields
- `site.js` sends the forms, runs the services search and applies the settings from the admin. It finds services by their class names
- White, thin grey lines, Satoshi headings and Inter text from `fonts/`; the name Dotnapps beside the logo is Geist Mono (`.word`; the file holds only those letters); each app has its own colour (`web/src/data.json`)
- "Latest updates" is written by hand from what really shipped, in `web/src/sections/changelog/App.jsx`: add the newest at the top
- The app pictures in `img/app/` are real screenshots of the Dotnapps workspace app (shown as Orkha), taken from the
  local test copy, so every person, customer and amount in them is made up. Take new ones when the app changes
- Every service, app and industry keeps its own address. Everything respects `prefers-reduced-motion`

## Founder portfolio (`/founder`)

A separate, self-contained personal portfolio for the Dotnapps founder, in
[`founder/`](founder/). It does not touch the company site and is indexable
(canonical URL, `ProfilePage` JSON-LD and a `sitemap.xml` entry); it is not linked from
the company site's navigation yet.

- `founder/index.html`, `styles.css`, `script.js`; GSAP is self-hosted in `founder/vendor`, the fonts in `fonts/` (no CDN, no build step).
- One page with views (About, Dotnapps, Orkha, Edlanx, Work, Services, Journey, Writing, Contact) opened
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
  Orkha is first; its detail page (`data-panel="bos"`) opens from the card and is not on the dock.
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

## Chats tab in the admin

The website no longer has a chat (removed December 2026). `api/chats.js`, `api/_chatlib.js` and the **Chats** tab in `admin.html`
are left so the last conversations can still be read; each one is deleted 3 days after its last message, so they can go after that.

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
- **Hero / Content / Settings** — taglines (no longer shown: the home headline is now fixed in `web/`), Services and Products copy, social links, contact email and a site notice. Saved to the store and read by the site from `/api/config` (changes show within about 15 seconds).

**Local testing without a real store:** `DN_STORE=memory ADMIN_PASSWORD=test vercel dev` keeps data in memory only.

## Orkha on this site

Orkha is drawn like the real app (checked 30 December 2026): the logo and the app pictures in `img/orkha/` are the app's own files, the nine apps are in
`web/src/data.json`, the set-ups by kind of business and the four agents are written out in `web/src/pages/Products.jsx`. The Assistant in the small copy
answers by simple word rules from the made-up records on the page. When the app changes, change these places too.
