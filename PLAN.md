# Portfolio Site — Phased Implementation Plan

**Read this whole file before starting. Work through phases IN ORDER. Do not skip ahead or start Phase N+1 until Phase N is fully complete and I have reviewed it.**

## Rules for the agent (read first, follow always)

1. **One phase at a time.** After finishing a phase, STOP, summarize what you did, and wait for confirmation before continuing.
2. **Never invent facts about the developer, past projects, or client results.** All real details live in `PROJECT_CONTEXT.md`. If something isn't in that file and you need it (a stat, a client name, a testimonial), insert a clearly marked placeholder like `[[NEEDS REAL DATA: exact number of hours saved]]` — never make up a number or quote.
3. **No new dependencies, pages, or sections without asking.** If you think something should be added beyond what a phase describes, propose it in a short note instead of implementing it silently.
4. **Keep a running `CHANGELOG.md`** — one or two lines per phase describing exactly what was added/changed. This is your memory anchor across sessions; re-read it before starting each new phase.
5. **Tech stack is fixed** — do not substitute libraries: Next.js (App Router), TypeScript, Tailwind CSS, MDX for blog content. No CMS, no database, no auth in this build.
6. **Commit after each phase** (`git commit -m "Phase N: <short description>"`) so we always have a rollback point.
7. If a task in a phase is ambiguous, ask a clarifying question rather than guessing.

---

## Phase 0 — Project Setup

- Initialize a Next.js 15 (App Router) project with TypeScript in the current folder (`saad-portfolio`).
- Install and configure Tailwind CSS.
- Set up ESLint + Prettier with sane defaults.
- Initialize git, create `.gitignore`, make first commit ("Phase 0: project scaffold").
- Create empty `CHANGELOG.md`.
- Create folder structure:
  ```
  /app
  /components
  /content/blog       (for MDX posts, empty for now)
  /content/projects    (for case study data, empty for now)
  /public/images
  /lib
  ```
- **Deliverable:** app runs locally with `npm run dev`, shows default Next.js page, no errors.

**STOP. Confirm before continuing.**

---

## Phase 1 — Design Tokens & Base Layout

**Design system (fixed — do not substitute without asking):**

- **Palette:**
  - `ink` `#0E1116` — primary dark background
  - `paper` `#F2F1EC` — light section background (cool off-white, not cream-beige)
  - `signal` `#12B3A6` — teal accent (used for links, active states, the node/connection motif — deliberately NOT orange/terracotta or neon green)
  - `slate` `#4B5563` — secondary text/muted UI
  - `ink-text` `#12151A` — body text on light backgrounds
  - `paper-text` `#EDEEF0` — body text on dark backgrounds
- **Type:**
  - Display/headings: **Fraunces** (adds warmth and character, avoids generic tech-grotesk default)
  - Body: **Inter**
  - Utility/data/code labels (stats, tech tags, dates): **JetBrains Mono** — thematically fitting given Saad's dev/automation identity
- **Signature layout element:** Saad's career and n8n specialty give a natural, justified motif — render the **Experience section as an actual node-and-line timeline** (small circular nodes connected by thin lines, echoing workflow-diagram visuals like n8n's own canvas) rather than a generic bullet list. This is earned by real content (a real chronological sequence), not decoration for its own sake. Use the `signal` teal for the connecting line/active node.
- Spacing scale: standard Tailwind scale, generous whitespace — avoid cramming given the density of real content (5 jobs, multiple case studies).

- Define these as Tailwind config tokens in `tailwind.config.ts`.
- Build the base layout: `app/layout.tsx` with header (logo/name + nav), footer (contact links, GitHub, socials), shared container width.
- Build a simple, accessible nav: Home, Work, Services, About, Blog, Contact.
- Dark mode: the `ink` background is the primary look, not an optional toggle — use `paper` for alternating section backgrounds instead of a light/dark mode switch, to keep the palette intentional rather than doubling the design surface. Confirm with me if you'd prefer an actual toggle instead.
- **Deliverable:** Empty pages for each nav route, all sharing consistent header/footer, correct fonts, colors, and node-timeline component scaffolded (even if empty of content).

**STOP. Confirm before continuing.**

---

## Phase 2 — Homepage: Hero + Proof Strip

Build `app/page.tsx` sections in this order:

1. **Hero** — outcome-first headline (pull exact wording from `PROJECT_CONTEXT.md` positioning section, or draft 2-3 options for me to choose from if not finalized). Subheading naming the stack briefly. One clear CTA button ("View my work" or "Book a call" — confirm which).
2. **Proof/tech strip** — logos or clean text row of tools: React, Next.js, Node.js, PHP, Laravel, Python, n8n. Use simple icon set (e.g., `react-icons` or plain SVGs) — do not fetch external logo images without checking license.

- No stats/numbers here unless they're in `PROJECT_CONTEXT.md` as confirmed-real.
- **Deliverable:** Hero renders responsively, looks intentional (not a generic template), passes a quick mobile-width check.

**STOP. Confirm before continuing.**

---

## Phase 3 — Case Studies / Work Section

- Create a `content/projects/*.mdx` (or `.ts` data file — agent's choice, but consistent) structure for each project, with fields: `title`, `year`, `client` (generic descriptor if name can't be shared, e.g. "a logistics company"), `problem`, `solution`, `techUsed[]`, `outcome`, `outcomeIsProjected` (boolean — should be `false` for all of these, since they're real), `demoGifPath` (optional), `slug`.
- Build `/work` listing page — card grid, each card shows title + year + one-line problem + tech tags.
- Build `/work/[slug]` detail page template rendering: Problem → Solution → Screenshots/demo (placeholder image blocks if none available yet) → Tech used → Outcome.
- **Populate with the 5 REAL projects from `PROJECT_CONTEXT.md`** (Auction System, Logistics Management System, School Management System, Membership Registration System, Inventory Management System). Write honest, non-dramatized descriptions from the resume bullets — do not invent metrics or client names not confirmed in `PROJECT_CONTEXT.md`. Where a detail is missing (screenshots, exact scope specifics), insert `[[NEEDS: e.g. screenshot, exact scope detail]]` as a code comment, not user-facing text.
- **Deliverable:** `/work` listing with all 5 real projects, and at least one full `/work/[slug]` page (recommend starting with Auction System — most visually and technically compelling) rendering correctly.

**STOP. Confirm before continuing.**

---

## Phase 4 — Services Section

- Build `/services` page with three clearly separated offers (exact copy from `PROJECT_CONTEXT.md` → Services section):
  1. Custom web app development
  2. Business process automation
  3. Combined offer (the differentiator — give this the most visual weight)
- Each offer: short description, "who it's for," and a CTA to contact.
- **Deliverable:** Clean, scannable services page, mobile responsive.

**STOP. Confirm before continuing.**

---

## Phase 5 — About + Testimonials

- Build `/about` — bio drawn from `PROJECT_CONTEXT.md` positioning section, photo placeholder if no photo yet.
- Render the **experience timeline using the node-and-line component** built in Phase 1, populated with the real 5-entry work history (Navicosoft, Mikango Media, BitsPhile, Erozgaar Center, University of Education) in chronological order — this is a real sequence, so the numbered/node treatment is earned here.
- Include Education section (MS CS — ML/NLP/research thesis, BS IT) and Certifications, since the academic + research background is a genuine differentiator worth surfacing prominently, not burying at the bottom.
- Build a testimonials component (reusable, used on homepage + about page). Zero real testimonials exist yet — render the section conditionally (don't show empty/fake testimonials); add a code comment noting it's ready for content once Saad collects quotes from Navicosoft/Mikango contacts.
- **Deliverable:** About page complete with real timeline, education, and certifications; testimonial component built and ready but not showing placeholder/fake quotes.

**STOP. Confirm before continuing.**

---

## Phase 6 — Blog (MDX)

- Set up MDX support (`@next/mdx` or `contentlayer` — agent's choice, explain which and why in the phase summary).
- Build `/blog` listing page and `/blog/[slug]` post template.
- Add ONE real placeholder post explaining the site itself ("How I built this portfolio") as a working example — mark it clearly as a sample post I can edit/replace.
- **Deliverable:** Blog list + single working post render correctly with proper typography for long-form content.

**STOP. Confirm before continuing.**

---

## Phase 7 — Contact Form

- Build `/contact` page with a simple form (name, email, message, optional "what do you need help with" dropdown).
- Wire the form to a Next.js API route.
- For sending: use **Resend** (or ask me which email service I've set up) — do NOT hardcode any API keys in code; use `.env.local` and confirm I've created the file.
- Add basic validation and a success/error state (in the interface's voice — clear, no vague errors).
- **Deliverable:** Form submits successfully in local testing (or clearly logs what it would send, if no email service key is configured yet).

**STOP. Confirm before continuing.**

---

## Phase 8 — Polish & Launch Prep

- Run a responsive check across mobile/tablet/desktop breakpoints for every page.
- Add meta tags, Open Graph image, favicon, page titles per route (for SEO).
- Add `sitemap.xml` and `robots.txt`.
- Run Lighthouse (or ask me to run it) — flag any performance/accessibility issues found, fix what's reasonable.
- Confirm visible keyboard focus states exist on all interactive elements.
- Write a short `DEPLOY.md` with steps to push this repo to GitHub and deploy via Hostinger's Node.js app + GitHub integration.
- **Deliverable:** Site is deploy-ready; `DEPLOY.md` gives exact steps.

**STOP. Confirm before continuing.**

---

## After Phase 8

Do not start building additional features (e.g., real n8n integrations, live chat widgets, dashboards) without a new phase file — those are separate projects to build individually and link into the case studies later, not part of the portfolio shell itself.